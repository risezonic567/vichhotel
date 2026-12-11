import { useState } from "react";

export default function WeddingImage({ src, alt, className = "", ...props }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`bg-[#F3F1EC] ${className}`}>
      {!failed && (
        <img
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
          decoding="async"
          loading="lazy"
          {...props}
        />
      )}
    </div>
  );
}
