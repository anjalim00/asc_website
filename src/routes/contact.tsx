import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Layout } from "@/components/Layout";
import contactHero from "@/assets/contact-hero.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — Anil Scientific Co." },
      {
        name: "description",
        content:
          "Get in touch with Anil Scientific Co. for inquiries about our scientific instruments.",
      },
    ],
  }),
  component: ContactPage,
});

const fields = [
  ["firstName", "First Name"],
  ["lastName", "Last Name"],
  ["company", "Company"],
  ["email", "Email"],
  ["country", "Country"],
  ["city", "City"],
  ["phone", "Phone"],
  ["postal", "Postal Code"],
] as const;

const requiredFields = ["firstName", "lastName", "company", "email", "city", "country", "phone"];

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    company: "",
    email: "",
    country: "",
    city: "",
    phone: "",
    postal: "",
    description: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const handleInputChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFocus = (name: string) => {
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: false }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Check required fields
    const newErrors: Record<string, boolean> = {};
    let hasError = false;

    requiredFields.forEach((field) => {
      if (!formData[field as keyof typeof formData].trim()) {
        newErrors[field] = true;
        hasError = true;
      }
    });

    if (hasError) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      // POST directly to our separate Python API server running on port 5001
      const response = await fetch("http://localhost:5001/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          _subject: "Inquiry from ASC Website",
          "First Name": formData.firstName,
          "Last Name": formData.lastName,
          Company: formData.company,
          Email: formData.email,
          City: formData.city,
          Country: formData.country,
          Phone: formData.phone,
          "Postal Code": formData.postal || "N/A",
          Description: formData.description || "N/A",
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitted(true);
        // Reset form
        setFormData({
          firstName: "",
          lastName: "",
          company: "",
          email: "",
          country: "",
          city: "",
          phone: "",
          postal: "",
          description: "",
        });
      } else {
        alert(data.error || "There was an issue sending your request. Please try again.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("Could not connect to the backend API server. Please verify if backend_server.py is running on http://localhost:5001");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      {/* Full screen width container matching the standard px-12 padding */}
      <div className="w-full px-12 py-8">
        <div className="mx-auto max-w-4xl">
          {/* Header Hero Banner */}
          <div className="relative h-64 overflow-hidden rounded-t-2xl">
            <img
              src={contactHero}
              alt="Contact Hero Banner"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60" />
            <h1
              className="absolute inset-0 flex items-center justify-center text-4xl font-bold tracking-[0.3em] text-white"
              style={{ fontFamily: "Georgia, serif" }}
            >
              CONTACT US
            </h1>
          </div>

          {/* Form wrapper */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-0 rounded-b-2xl bg-slate-100 p-10 shadow-md"
          >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {fields.map(([name, label]) => {
                const isMandatory = requiredFields.includes(name);
                const hasError = errors[name];

                return (
                  <label key={name} className="block text-sm">
                    <span className="font-semibold text-slate-800">
                      {label}{" "}
                      {isMandatory && (
                        <span style={{ color: "var(--brand-red)" }}>*</span>
                      )}
                    </span>
                    <input
                      type={name === "email" ? "email" : "text"}
                      name={name}
                      value={formData[name as keyof typeof formData]}
                      onChange={(e) => handleInputChange(name, e.target.value)}
                      onFocus={() => handleFocus(name)}
                      className="mt-2 h-11 w-full rounded-md border px-3 outline-none transition-all focus:ring-2 focus:ring-blue-200"
                      style={{
                        borderColor: hasError ? "var(--brand-red)" : "var(--brand-blue)",
                        backgroundColor: hasError ? "#FEE2E2" : "white",
                      }}
                    />
                  </label>
                );
              })}
            </div>

            {/* Description (Non-mandatory) */}
            <label className="mt-6 block text-sm">
              <span className="font-semibold text-slate-800">
                Describe your inquiry
              </span>
              <textarea
                name="description"
                rows={5}
                value={formData.description}
                onChange={(e) => handleInputChange("description", e.target.value)}
                onFocus={() => handleFocus("description")}
                className="mt-2 w-full rounded-md border px-3 py-2 outline-none transition-all focus:ring-2 focus:ring-blue-200"
                style={{
                  borderColor: errors.description ? "var(--brand-red)" : "var(--brand-blue)",
                  backgroundColor: errors.description ? "#FEE2E2" : "white",
                }}
              />
            </label>

            {/* Action Bar */}
            <div className="mt-8 flex items-center justify-end gap-6">
              {submitted && (
                <span className="text-sm font-semibold text-emerald-700">
                  Thank You! We'll reach out to you shortly.
                </span>
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-md px-10 py-3 text-sm font-bold tracking-widest text-white shadow transition-transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ background: "var(--brand-blue)" }}
              >
                {isSubmitting ? "SENDING..." : "SUBMIT"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}
