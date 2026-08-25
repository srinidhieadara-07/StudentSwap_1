'use client';

import React, { useState, useRef } from 'react';
import { Upload, X, ArrowLeft, ArrowRight, Image as ImageIcon, AlertCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase/client';

interface ImageUploaderProps {
  images: string[];
  onChange: (images: string[]) => void;
  maxImages?: number;
}

export default function ImageUploader({ images, onChange, maxImages = 6 }: ImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploadError(null);
    const validFiles: File[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      // Validate file type
      if (!['image/jpeg', 'image/png', 'image/webp', 'image/jpg'].includes(file.type)) {
        setUploadError('Only JPEG, PNG, and WebP images are allowed.');
        return;
      }
      // Validate max file size (5MB)
      if (file.size > 5 * 1024 * 1024) {
        setUploadError(`File "${file.name}" exceeds the 5MB maximum file size limit.`);
        return;
      }
      validFiles.push(file);
    }

    if (images.length + validFiles.length > maxImages) {
      setUploadError(`You can upload a maximum of ${maxImages} photos.`);
      return;
    }

    setIsUploading(true);
    const newImageUrls: string[] = [];

    for (const file of validFiles) {
      try {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`;
        const filePath = `listings/${fileName}`;

        // Attempt Supabase storage upload
        const { error: uploadError } = await supabase.storage
          .from('listing-images')
          .upload(filePath, file);

        if (!uploadError) {
          const { data: publicUrlData } = supabase.storage
            .from('listing-images')
            .getPublicUrl(filePath);

          if (publicUrlData?.publicUrl) {
            newImageUrls.push(publicUrlData.publicUrl);
            continue;
          }
        }

        // Fallback to local Data URL preview for offline/instant use
        const reader = new FileReader();
        const localDataUrl = await new Promise<string>((resolve) => {
          reader.onload = (event) => resolve(event.target?.result as string);
          reader.readAsDataURL(file);
        });
        newImageUrls.push(localDataUrl);
      } catch {
        // Local preview fallback
        const previewUrl = URL.createObjectURL(file);
        newImageUrls.push(previewUrl);
      }
    }

    onChange([...images, ...newImageUrls]);
    setIsUploading(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeImage = (index: number) => {
    const updated = images.filter((_, i) => i !== index);
    onChange(updated);
  };

  const moveImage = (index: number, direction: 'left' | 'right') => {
    const targetIndex = direction === 'left' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= images.length) return;

    const newArr = [...images];
    const temp = newArr[index];
    newArr[index] = newArr[targetIndex];
    newArr[targetIndex] = temp;
    onChange(newArr);
  };

  return (
    <div className="space-y-4">
      {/* Upload Dropzone */}
      <div
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-3xl p-8 text-center cursor-pointer transition-all ${
          images.length >= maxImages
            ? 'opacity-50 pointer-events-none border-outline-variant'
            : 'border-primary/40 hover:border-primary bg-surface-container-low hover:bg-surface-container'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          onChange={handleFileSelect}
          className="hidden"
        />

        <div className="w-14 h-14 mx-auto rounded-full bg-primary-container/40 flex items-center justify-center text-primary mb-3">
          <Upload className="w-6 h-6" />
        </div>
        <h4 className="font-headline font-bold text-base text-on-surface mb-1">
          {isUploading ? 'Uploading photos...' : 'Upload Photos'}
        </h4>
        <p className="text-xs text-on-surface-variant max-w-sm mx-auto">
          Drag & drop or click to browse. JPEG, PNG, or WebP up to 5MB each ({images.length}/{maxImages} uploaded).
        </p>
      </div>

      {/* Error Message */}
      {uploadError && (
        <div className="flex items-center gap-2 p-3 rounded-2xl bg-error-container text-error text-xs font-semibold">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{uploadError}</span>
        </div>
      )}

      {/* Image Preview Grid */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 pt-2">
          {images.map((src, index) => (
            <div
              key={index}
              className="group relative aspect-square rounded-2xl overflow-hidden bg-surface-container-high border border-outline-variant/40 shadow-sm"
            >
              <img src={src} alt={`Listing photo ${index + 1}`} className="w-full h-full object-cover" />

              {/* Cover Photo Badge */}
              {index === 0 && (
                <div className="absolute top-2 left-2 bg-primary text-on-primary text-[10px] font-headline font-bold px-2 py-0.5 rounded-full shadow">
                  Cover Photo
                </div>
              )}

              {/* Delete Button */}
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute top-2 right-2 w-7 h-7 rounded-full bg-surface/90 hover:bg-error hover:text-white text-on-surface flex items-center justify-center transition-colors shadow"
                aria-label="Remove photo"
              >
                <X className="w-3.5 h-3.5" />
              </button>

              {/* Reorder Arrows */}
              <div className="absolute bottom-2 inset-x-2 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity bg-surface/90 backdrop-blur-sm p-1 rounded-xl shadow-sm">
                <button
                  type="button"
                  disabled={index === 0}
                  onClick={() => moveImage(index, 'left')}
                  className="p-1 rounded text-on-surface disabled:opacity-30 hover:bg-surface-variant"
                  aria-label="Move left"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
                <span className="text-[10px] font-bold text-on-surface-variant">#{index + 1}</span>
                <button
                  type="button"
                  disabled={index === images.length - 1}
                  onClick={() => moveImage(index, 'right')}
                  className="p-1 rounded text-on-surface disabled:opacity-30 hover:bg-surface-variant"
                  aria-label="Move right"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
