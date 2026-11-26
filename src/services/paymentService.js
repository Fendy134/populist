import { supabase } from './supabase';
import { compressImageToBase64 } from './imageHelper';

export const paymentService = {
  async uploadPaymentProof(orderId, file) {
    const fileExt = file.name?.split('.').pop()?.toLowerCase() || 'jpg';
    const allowedTypes = ['jpg', 'jpeg', 'png', 'webp'];

    if (!allowedTypes.includes(fileExt)) {
      return { error: { message: 'Format file tidak didukung. Harap gunakan JPG, PNG, atau WebP.' } };
    }

    let proofUrl = '';

    // 1. Coba upload ke Supabase Storage bucket 'payments' jika bucket sudah dibuat
    try {
      const fileName = `${orderId}_${Date.now()}.${fileExt}`;
      const filePath = `payment-proofs/${fileName}`;

      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('payments')
        .upload(filePath, file, { upsert: true });

      if (!uploadError && uploadData) {
        proofUrl = filePath;
      } else {
        console.warn('Storage bucket payments not ready, using compressed Base64 fallback:', uploadError);
      }
    } catch (storageErr) {
      console.warn('Storage upload exception, using compressed Base64 fallback:', storageErr);
    }

    // 2. Fallback otomatis jika bucket belum ada / "Bucket not found":
    // Kompresi bukti transfer menggunakan Canvas menjadi format ringan (~100KB)
    if (!proofUrl) {
      try {
        proofUrl = await compressImageToBase64(file, 1000, 0.82);
      } catch (compressErr) {
        console.error('Failed to compress image:', compressErr);
        return { error: { message: 'Gagal memproses gambar bukti transfer.' } };
      }
    }

    // 3. Simpan data bukti pembayaran ke tabel payments
    const { data, error } = await supabase
      .from('payments')
      .upsert({
        order_id: orderId,
        payment_method: 'bank_transfer',
        payment_proof_url: proofUrl,
        payment_status: 'pending_verification'
      }, {
        onConflict: 'order_id'
      })
      .select()
      .single();

    if (!error) {
      await supabase
        .from('orders')
        .update({ order_status: 'pending_verification' })
        .eq('id', orderId);
    }

    return { data, error };
  },

  async getPaymentByOrderId(orderId) {
    const { data, error } = await supabase
      .from('payments')
      .select('*')
      .eq('order_id', orderId)
      .single();
    return { data, error };
  },

  async getAllPayments() {
    try {
      const { data: payments, error } = await supabase
        .from('payments')
        .select(`
          *,
          orders (
            id,
            order_number,
            total_amount,
            user_id,
            address_snapshot
          )
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      if (!payments || payments.length === 0) return { data: [], error: null };

      // Fetch user profiles separately to avoid cross-schema PostgREST relationship issues
      const userIds = [...new Set(payments.map(p => p.orders?.user_id).filter(Boolean))];
      let profilesMap = {};
      if (userIds.length > 0) {
        const { data: profiles } = await supabase
          .from('profiles')
          .select('id, full_name, email')
          .in('id', userIds);
        if (profiles) {
          profilesMap = Object.fromEntries(profiles.map(p => [p.id, p]));
        }
      }

      const merged = payments.map(p => ({
        ...p,
        orders: p.orders ? {
          ...p.orders,
          profiles: profilesMap[p.orders.user_id] || {
            full_name: p.orders.address_snapshot?.recipient_name || 'Customer',
            email: '-'
          }
        } : null
      }));

      return { data: merged, error: null };
    } catch (err) {
      console.error('Error fetching all payments:', err);
      return { data: [], error: err };
    }
  },

  async verifyPayment(paymentId, status, adminId) {
    const { data, error } = await supabase
      .from('payments')
      .update({
        payment_status: status,
        verified_by: adminId,
        verified_at: new Date().toISOString()
      })
      .eq('id', paymentId)
      .select('*, orders(id)')
      .single();

    if (!error && data) {
      const newOrderStatus = status === 'approved' ? 'processing' : 'payment_rejected';
      await supabase
        .from('orders')
        .update({ order_status: newOrderStatus })
        .eq('id', data.orders.id);
    }

    return { data, error };
  },

  getPaymentProofUrl(filePath) {
    if (!filePath) return '';
    if (filePath.startsWith('data:') || filePath.startsWith('http://') || filePath.startsWith('https://')) {
      return filePath;
    }
    try {
      const { data } = supabase.storage
        .from('payments')
        .getPublicUrl(filePath);
      return data?.publicUrl || filePath;
    } catch {
      return filePath;
    }
  }
};
