import { useEffect, useState } from "react";
import { FALLBACK_IMAGE } from "@/lib/images";

// Product image: lazy by default, local fallback when the file is missing.
const ProductImage = ({ src, alt = "", className = "", loading = "lazy", width, height }) => {
  const [current, setCurrent] = useState(src || FALLBACK_IMAGE);

  useEffect(() => {
    setCurrent(src || FALLBACK_IMAGE);
  }, [src]);

  return (
    <img
      src={current}
      alt={alt}
      loading={loading}
      decoding="async"
      width={width}
      height={height}
      className={className}
      onError={() => {
        if (current !== FALLBACK_IMAGE) setCurrent(FALLBACK_IMAGE);
      }}
    />
  );
};

export default ProductImage;
