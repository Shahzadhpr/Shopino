import { useEffect, useRef, useState } from "react";
import { TbPhotoPlus, TbX } from "react-icons/tb";
import { MAX_IMAGES, validateImageFiles } from "@/lib/productForm";

// Image picker with previews; Blob URLs are revoked on remove/unmount.
const ImageUpload = ({ images = [], onChange, error }) => {
  const inputRef = useRef(null);
  const [fileErrors, setFileErrors] = useState([]);
  const imagesRef = useRef(images);
  imagesRef.current = images;

  // Revoke any remaining preview URLs when the form unmounts.
  useEffect(
    () => () => {
      for (const image of imagesRef.current) {
        if (image.preview?.startsWith("blob:")) URL.revokeObjectURL(image.preview);
      }
    },
    [],
  );

  const handlePick = (event) => {
    const files = Array.from(event.target.files || []);
    event.target.value = "";
    const { valid, errors } = validateImageFiles(files, images.length);
    setFileErrors(errors);
    if (valid.length) {
      onChange([
        ...images,
        ...valid.map((file) => ({ file, preview: URL.createObjectURL(file) })),
      ]);
    }
  };

  const handleRemove = (index) => {
    const target = images[index];
    if (target?.preview?.startsWith("blob:")) URL.revokeObjectURL(target.preview);
    onChange(images.filter((_, i) => i !== index));
  };

  return (
    <div>
      <div className="grid grid-cols-3 gap-2">
        {images.map((image, index) => (
          <div key={image.preview || image.existingUrl || index} className="group relative overflow-hidden rounded-xl border border-sky-100">
            <img
              src={image.preview || image.existingUrl}
              alt={`تصویر محصول ${index + 1}`}
              className="h-24 w-full object-cover"
            />
            {index === 0 && (
              <span className="absolute bottom-1 right-1 rounded-md bg-blue-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                اصلی
              </span>
            )}
            <button
              type="button"
              onClick={() => handleRemove(index)}
              aria-label={`حذف تصویر ${index + 1}`}
              className="absolute left-1 top-1 flex size-7 items-center justify-center rounded-lg bg-white/90 text-red-600 shadow transition hover:bg-red-50">
              <TbX className="size-4" />
            </button>
          </div>
        ))}
        {images.length < MAX_IMAGES && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex h-24 flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-sky-300 text-blue-700 transition hover:bg-sky-50">
            <TbPhotoPlus className="size-7" />
            <span className="text-xs font-bold">افزودن تصویر</span>
          </button>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        hidden
        aria-label="انتخاب تصاویر محصول"
        onChange={handlePick}
      />
      <p className="mt-1 text-xs text-slate-400">JPG، PNG یا WebP — حداکثر ۵ مگابایت و {MAX_IMAGES} تصویر</p>
      {(error || fileErrors.length > 0) && (
        <div role="alert" className="mt-1 space-y-0.5">
          {error && <p className="text-xs font-medium text-red-600">{error}</p>}
          {fileErrors.map((message) => (
            <p key={message} className="text-xs font-medium text-red-600">
              {message}
            </p>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
