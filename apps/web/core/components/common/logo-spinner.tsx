import { BrandLogo } from "@/components/branding/logo";

export function LogoSpinner() {
  return (
    <div className="flex items-center justify-center">
      <BrandLogo className="h-6 w-auto sm:h-11 object-contain" />
    </div>
  );
}
