type TBrandLogoProps = {
  width?: string | number;
  height?: string | number;
  className?: string;
  color?: string;
};

const BRAND_LOGO_SRC = "/brand/waterproof-main-logo.svg";

export function BrandLogo({ width = "85", height = "52", className, color }: TBrandLogoProps) {
  void color;

  return <img src={BRAND_LOGO_SRC} alt="Waterproof Web Wizard" width={width} height={height} className={className} />;
}

export function BrandLockup({ width = "253", height = "53", className, color }: TBrandLogoProps) {
  void color;

  return <img src={BRAND_LOGO_SRC} alt="Waterproof Web Wizard" width={width} height={height} className={className} />;
}
