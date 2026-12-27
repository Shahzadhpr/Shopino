import { useEffect, useState } from "react";
import { FALLBACK_IMAGE } from "@/lib/images";

// Product image with a graceful local fallback when the API file is missing.
const ProductImage = ({ src, alt = "", className = "", loading = "lazy" }) => {
  const [current, setCurrent] = useState(src || FALLBACK_IMAGE);

  useEffect(() => {
    setCurrent(src || FALLBACK_IMAGE);
  }, [src]);

  return (
    <img
      src={current}
      alt={alt}
      loading={loading}
      className={className}
      onError={() => {
        if (current !== FALLBACK_IMAGE) setCurrent(FALLBACK_IMAGE);
      }}
    />
  );
};

export default ProductImage;
