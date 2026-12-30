import { supabase, isSupabaseConfigured } from './supabase';

const BUCKET = 'media';
const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

function readAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.readAsDataURL(file);
  });
}

/**
 * Upload an image file to Supabase Storage (public `media` bucket),
 * or convert to a data URL when running in local preview mode.
 */
export async function uploadMediaImage(file, folder = 'uploads') {
  if (!file) throw new Error('Please choose an image file.');
  if (!file.type.startsWith('image/')) {
    throw new Error('Only image files (JPG, PNG, WebP, GIF, SVG) are allowed.');
  }
  if (file.size > MAX_BYTES) {
    throw new Error('Image is too large. Maximum file size is 5 MB.');
  }

  if (!isSupabaseConfigured || !supabase) {
    return readAsDataUrl(file);
  }

  const ext = (file.name.split('.').pop() || 'png').toLowerCase().replace(/[^a-z0-9]/g, '');
  const cleanName = file.name
    .replace(/\.[^.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40) || 'image';
  const filePath = `${folder}/${Date.now()}-${cleanName}.${ext}`;

  const { error: uploadError } = await supabase.storage.from(BUCKET).upload(filePath, file, {
    cacheControl: '31536000',
    upsert: false,
    contentType: file.type
  });

  if (uploadError) {
    if (/bucket not found/i.test(uploadError.message)) {
      throw new Error(
        'Supabase Storage bucket "media" not found yet. Run supabase/storage.sql in Supabase SQL Editor and try again.'
      );
    }
    throw new Error(uploadError.message || 'Upload failed.');
  }

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(filePath);
  return data.publicUrl;
}
