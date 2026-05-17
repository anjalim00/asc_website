import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";

const services = [
  "Calibration and Repair",
  "Onsite Services",
  "Technical Support",
  "Knowledge Expert",
  "Training",
];

const body =
  "Brookfield Instruments are trusted for their durability, precision, and ease of use. Our certified service team ensures your instruments maintain peak performance through comprehensive inspection, calibration, and repair.";

export const Route = createFileRoute("/support")({
  head: () => ({
    meta: [
      { title: "Customer Support & Services — Anil Scientific Co." },
      {
        name: "description",
        content:
          "Calibration, onsite services, technical support, knowledge experts, and training for your laboratory instruments.",
      },
    ],
  }),
  component: SupportPage,
});

function SupportPage() {
  return (
    <Layout>
      <div className="grid w-full grid-cols-12 gap-8 px-8 py-10">
        <aside className="col-span-12 md:col-span-3">
          <h2
            className="mb-4 text-xl font-bold leading-tight"
            style={{ color: "var(--brand-blue)", fontFamily: "Georgia, serif" }}
          >
            CUSTOMER SUPPORT<br />& SERVICES
          </h2>
          <ul className="space-y-3 text-sm text-slate-700">
            {services.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </aside>
        <section className="col-span-12 space-y-5 md:col-span-9">
          {services.map((s) => (
            <div
              key={s}
              className="rounded-md bg-slate-100 p-6 shadow-sm"
            >
              <h3 className="text-lg font-bold">{s}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                {body}
              </p>
            </div>
          ))}
        </section>
      </div>
    </Layout>
  );
}
