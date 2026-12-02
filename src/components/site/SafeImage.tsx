import { useState, type ImgHTMLAttributes } from "react";
import { FALLBACK_IMAGE } from "@/lib/images";

export function SafeImage({ src, alt, loading = "lazy", ...rest }: ImgHTMLAttributes<HTMLImageElement>) {
  const [failed, setFailed] = useState(false);
  return (
    <img
      {...rest}
      src={failed || !src ? FALLBACK_IMAGE : src}
      alt={alt ?? ""}
      loading={loading}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
