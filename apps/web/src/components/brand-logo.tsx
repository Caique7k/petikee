import Image from "next/image";

type BrandLogoProps = {
  className?: string;
  priority?: boolean;
};

export function BrandLogo({ className = "", priority = false }: BrandLogoProps) {
  return (
    <a
      aria-label="Petikee Pet Shop — início"
      className={`brand-logo ${className}`.trim()}
      href="#inicio"
    >
      <Image
        alt="Logo original da Petikee Pet Shop"
        height={150}
        preload={priority}
        src="/images/petikee/brand/petikee-logo.jpg"
        width={150}
      />
    </a>
  );
}
