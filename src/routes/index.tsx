import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/home-hero.jpg";
import ascLogo from "@/assets/ASC-logo.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Anil Scientific Co. — Advanced Scientific Instruments" },
      {
        name: "description",
        content:
          "Delivering advanced scientific instruments for accurate viscosity analysis — trusted by research labs, pharma companies, and manufacturers worldwide.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="relative isolate flex min-h-screen flex-col overflow-hidden">
      {/* Hero background — flipped horizontally */}
      <img
        src={heroImg}
        alt="Laboratory microscopes"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ transform: "scaleX(-1)" }}
      />

      {/* Dark overlay for better contrast */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content block — left-aligned, vertically centered */}
      <div className="relative flex min-h-screen items-center px-16 py-14">
        <div className="flex flex-col items-start max-w-md">
          {/* Logo with radial dark glow behind it */}
          <div className="relative mb-6">
            <div
              className="absolute inset-0 -m-10 rounded-full"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.35) 45%, transparent 75%)",
              }}
            />
            <img
              src={ascLogo}
              alt="Anil Scientific Co. Logo"
              className="relative h-56 w-auto object-contain"
            />
          </div>

          <p
            className="text-base font-medium leading-relaxed"
            style={{ color: "white" }}
          >
            Delivering advanced scientific instruments for accurate viscosity
            analysis — trusted by research labs, pharma companies, and
            manufacturers worldwide.
          </p>

          <Link
            to="/products"
            id="explore-now-btn"
            className="mt-10 inline-flex w-fit items-center justify-center rounded-full px-12 py-4 text-sm font-semibold tracking-widest text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
            style={{ background: "var(--brand-blue)" }}
          >
            EXPLORE NOW
          </Link>
        </div>
      </div>
    </div>
  );
}
