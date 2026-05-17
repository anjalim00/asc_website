import ascLogo from "@/assets/ASC-logo.png";

export function Logo({ className = "", imgClassName = "h-16 w-auto" }: { className?: string; imgClassName?: string }) {
  return (
    <div className={`flex items-center ${className}`}>
      <img
        src={ascLogo}
        alt="Anil Scientific Co. Logo"
        className={`object-contain ${imgClassName}`}
      />
    </div>
  );
}
