import { Link } from "@tanstack/react-router";
import { Search, Mail } from "lucide-react";
import { Logo } from "./Logo";

const navItems = [
  { to: "/products", label: "PRODUCTS" },
  { to: "/support", label: "CUSTOMER SUPPORT & SERVICES" },
  { to: "/contact", label: "CONTACT US" },
  { to: "/about", label: "ABOUT US" },
] as const;

export function Header() {
  return (
    <header className="bg-white">
      <div className="flex items-center justify-between gap-4 px-8 py-4">
        {/* Logo — larger */}
        <Link to="/" className="shrink-0">
          <Logo imgClassName="h-32 w-auto" />
        </Link>

        {/* Nav bar — diagonal top-left & bottom-right corners, rounded top-right & bottom-left */}
        <nav className="flex-1 px-4">
          <div
            className="flex items-center gap-6 px-8 py-3 text-sm font-semibold tracking-wider text-white"
            style={{
              background: "#3651C8",
              borderRadius: "20px 0px 20px 0px",
            }}
          >
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeProps={{ className: "underline underline-offset-4" }}
                className="whitespace-nowrap hover:underline underline-offset-4"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>

        {/* Search + Mail */}
        <div className="flex shrink-0 items-center gap-3">
          <div
            className="flex h-9 w-52 items-center gap-2 rounded-full border px-3 text-sm text-muted-foreground"
            style={{ borderColor: "var(--brand-blue)" }}
          >
            <Search className="h-4 w-4" />
            <input
              type="text"
              placeholder="Search"
              className="flex-1 bg-transparent outline-none"
            />
          </div>
          <Mail className="h-6 w-6" style={{ color: "var(--brand-blue)" }} />
        </div>
      </div>

      {/* Red rule */}
      <div className="h-px w-full" style={{ background: "var(--brand-rule)" }} />
    </header>
  );
}
