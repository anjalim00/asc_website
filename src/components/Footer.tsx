import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer
      className="w-full px-12 py-10"
      style={{ background: "var(--brand-footer)" }}
    >
      <div className="flex w-full flex-row items-center justify-between gap-8">
        {/* Left Column Group: 2 sub-columns of links */}
        <div className="grid grid-cols-2 gap-x-16 gap-y-4 text-sm font-bold tracking-wide text-slate-700">
          <div className="flex flex-col gap-2">
            <Link to="/products" className="hover:text-slate-900 transition-colors">
              PRODUCTS
            </Link>
            <Link to="/support" className="leading-tight hover:text-slate-900 transition-colors">
              CUSTOMER SUPPORT<br />& SERVICES
            </Link>
            <Link to="/about" className="hover:text-slate-900 transition-colors">
              ABOUT US
            </Link>
          </div>
          
          <div className="flex flex-col gap-2">
            <Link to="/contact" className="hover:text-slate-900 transition-colors">
              CONTACT US
            </Link>
            <span className="cursor-default">
              TERMS OF SERVICE
            </span>
            <span className="cursor-default">
              FAQ
            </span>
          </div>
        </div>

        {/* Right Side Logo */}
        <div className="shrink-0">
          <Logo imgClassName="h-28 w-auto" />
        </div>
      </div>
    </footer>
  );
}
