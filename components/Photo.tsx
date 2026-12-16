import Image, { type ImageProps } from "next/image";
import { blurOf } from "@/lib/photo-loader";

/** next/image with a soft preview that is already in the page. */
export function Photo({ src, alt, ...rest }: Omit<ImageProps, "src"> & { src: string }) {
  const blur = blurOf(src);
  return <Image src={src} alt={alt} decoding={rest.preload ? "sync" : "async"} {...rest} {...(blur ? { placeholder: "blur" as const, blurDataURL: blur } : {})} />;
}
