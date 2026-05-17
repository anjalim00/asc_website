import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";

const paragraph =
  "Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Anil Scientific Co." },
      {
        name: "description",
        content:
          "Learn about Anil Scientific Co., our mission, and our commitment to scientific excellence.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <Layout>
      <div className="mx-auto max-w-4xl px-6 py-10">
        <h1
          className="text-center text-4xl tracking-widest"
          style={{ color: "var(--brand-blue)", fontFamily: "Georgia, serif" }}
        >
          ABOUT US
        </h1>
        <div className="mt-8 rounded-2xl bg-slate-100 p-10 shadow-md">
          <div className="space-y-6 text-slate-800 leading-relaxed">
            <p>{paragraph}</p>
            <p>{paragraph}</p>
            <p>{paragraph}</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
