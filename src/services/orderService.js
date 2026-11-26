import { supabase } from './supabase';

export const orderService = {
  async createOrder({ addressData, cartItems, subtotal, shippingCost }) {
    const { data, error } = await supabase.rpc('create_order', {
      p_address_data: addressData,
      p_cart_items: cartItems.map(item => ({
        product_id: item.product_id,
        variant_id: item.variant_id,
        product_name: item.products.name,
        product_image: item.products.image_url,
        size: item.product_variants.size,
        quantity: item.quantity,
        price: item.products.price
      })),
      p_subtotal: subtotal,
      p_shipping_cost: shippingCost
    });
    return { data, error };
  },

  async getMyOrders() {
    const { data, error } = await supabase
      .from('orders')
      .select(`
        *,
        order_items (*),
        payments (*)
      `)
      .order('created_at', { ascending: false });
    return { data, error };
  },

  async getOrderById(orderId) {
    const { data, error } = await supabase
      .from('orders')
      .select(`
        *,
        order_items (*),
        payments (*)
      `)
      .eq('id', orderId)
      .single();
    return { data, error };
  },

  async getAllOrders() {
    try {
      const { data: orders, error } = await supabase
        .from('orders')
        .select(`
          *,
          order_items (*),
          payments (*)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      if (!orders || orders.length === 0) return { data: [], error: null };

      // Fetch user profiles separately to avoid cross-schema PostgREST relationship issues
      const userIds = [...new Set(orders.map(o => o.user_id).filter(Boolean))];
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

      const merged = orders.map(o => ({
        ...o,
        profiles: profilesMap[o.user_id] || {
          full_name: o.address_snapshot?.recipient_name || 'Customer',
          email: o.address_snapshot?.email || '-'
        }
      }));

      return { data: merged, error: null };
    } catch (err) {
      console.error('Error fetching all orders:', err);
      return { data: [], error: err };
    }
  },

  async updateOrderStatus(orderId, status) {
    const { data, error } = await supabase
      .from('orders')
      .update({ order_status: status })
      .eq('id', orderId)
      .select()
      .single();
    return { data, error };
  }
};
