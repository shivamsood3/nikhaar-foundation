import Image from "next/image";

export function Photo({
  src,
  alt,
  className = "",
  priority = false,
  position = "center",
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  position?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-plaster-deep ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        className="object-cover"
        style={{ objectPosition: position }}
      />
    </div>
  );
}
