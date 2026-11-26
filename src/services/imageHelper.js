import { supabase } from './supabase';

/**
 * Extracts all images from a product object.
 * Supports array, delimited string (|||), JSON string, or single URL.
 */
export function getProductImages(product) {
  if (!product) return [];

  // Check array property
  if (Array.isArray(product.images) && product.images.length > 0) {
    return product.images.filter(Boolean);
  }

  const raw = product.image_url;
  if (!raw || typeof raw !== 'string') return [];

  // Delimited with |||
  if (raw.includes('|||')) {
    return raw.split('|||').map(s => s.trim()).filter(Boolean);
  }

  // JSON array string
  if (raw.trim().startsWith('[') && raw.trim().endsWith(']')) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.filter(Boolean);
      }
    } catch {}
  }

  return [raw.trim()];
}

/**
 * Compresses an image file locally using canvas (max 1200px width/height, quality 0.85)
 * Returns a Promise resolving to a clean compressed Base64 Data URL.
 */
export function compressImageToBase64(file, maxWidth = 1200, quality = 0.85) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        if (width > maxWidth || height > maxWidth) {
          if (width > height) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          } else {
            width = Math.round((width * maxWidth) / height);
            height = maxWidth;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(dataUrl);
      };
      img.onerror = (err) => reject(err);
    };
    reader.onerror = (err) => reject(err);
  });
}

/**
 * Uploads a file to Supabase Storage (bucket 'payments' or 'products').
 * If storage upload fails, automatically fallbacks to compressed Base64 Data URL.
 */
export async function uploadImageFile(file) {
  const fileExt = file.name.split('.').pop().toLowerCase();
  const cleanName = file.name.replace(/[^a-zA-Z0-9]/g, '_');
  const fileName = `products/${Date.now()}_${cleanName}.${fileExt}`;

  try {
    // Try Supabase Storage first
    const { data, error } = await supabase.storage
      .from('payments')
      .upload(fileName, file, { cacheControl: '3600', upsert: true });

    if (!error && data) {
      const { data: publicData } = supabase.storage
        .from('payments')
        .getPublicUrl(fileName);
      if (publicData?.publicUrl) {
        return publicData.publicUrl;
      }
    }
  } catch (storageErr) {
    console.warn('Storage upload fallback to Base64:', storageErr);
  }

  // Fallback to high quality compressed Base64 Data URL
  return await compressImageToBase64(file);
}
