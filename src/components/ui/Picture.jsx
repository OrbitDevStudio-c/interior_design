import { photo, srcSet } from "../../lib/images";

export default function Picture({ id, alt, sizes = "100vw", priority = false, className = "", ...props }) {
  return (
    <img
      sizes={sizes}
      srcSet={srcSet(id)}
      src={photo(id)}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      draggable="false"
      className={`bg-ink/10 h-full w-full object-cover ${className}`}
      {...props}
    />
  );
}
