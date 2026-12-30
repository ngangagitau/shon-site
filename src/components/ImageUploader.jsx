import React, { useRef, useState } from 'react';
import { Upload, Trash2, Image as ImageIcon } from 'lucide-react';
import { uploadMediaImage } from '../lib/storage';

export default function ImageUploader({
  label = 'Photo',
  value = '',
  onChange,
  folder = 'uploads',
  fit = 'cover'
}) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const publicUrl = await uploadMediaImage(file, folder);
      onChange(publicUrl);
    } catch (err) {
      setError(err.message || 'Could not upload photo.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="field field--full">
      <label>{label}</label>
      <div className="uploader">
        <div className={`uploader__preview ${fit === 'contain' ? 'uploader__preview--contain' : ''}`}>
          {value ? (
            <img src={value} alt="Preview" />
          ) : (
            <div className="uploader__placeholder">
              <ImageIcon size={24} />
              <span>No photo</span>
            </div>
          )}
        </div>

        <div className="uploader__controls">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <button
              type="button"
              className="btn btn-navy btn-sm"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
            >
              <Upload size={14} /> {uploading ? 'Uploading...' : value ? 'Change Photo' : 'Upload Photo'}
            </button>
            {value && (
              <button
                type="button"
                className="btn btn-outline-dark btn-sm"
                onClick={() => onChange('')}
                disabled={uploading}
              >
                <Trash2 size={14} /> Remove
              </button>
            )}
          </div>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleFile}
            style={{ display: 'none' }}
          />
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Or paste an image URL (https://...)"
            style={{ marginTop: 8, width: '100%', padding: '9px 12px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13 }}
          />
          <small style={{ color: '#64748b', fontSize: 11.5 }}>
            PNG, JPG, WebP or SVG &middot; Max 5 MB. Stored securely in Supabase Storage.
          </small>
          {error && <div className="alert-error" style={{ marginTop: 8, padding: '8px 12px', fontSize: 12.5 }}>{error}</div>}
        </div>
      </div>
    </div>
  );
}
