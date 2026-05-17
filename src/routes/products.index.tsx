import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";

// ── Product catalogue images ──────────────────────────────────────────────────
import imgAntibioticZoneReader from "@/assets/Product_Catalogue/antibiotic_zone_reader.png";
import imgBarnstedPatternWS from "@/assets/Product_Catalogue/barnsted_pattern_ws.png";
import imgBodIncubator from "@/assets/Product_Catalogue/bod_incubator.png";
import imgCentrifuge from "@/assets/Product_Catalogue/centrifuge.png";
import imgDoctorCentrifuge from "@/assets/Product_Catalogue/doctor_centrifuge.png";
import imgHeatingMentle from "@/assets/Product_Catalogue/heating_mentle.png";
import imgHorizontalQuickFreezer from "@/assets/Product_Catalogue/horizontal_quick_freezer.png";
import imgHumidityChamber from "@/assets/Product_Catalogue/humidity_chamber.png";
import imgIncubator from "@/assets/Product_Catalogue/incubator.png";
import imgLabRefrigerator from "@/assets/Product_Catalogue/lab_refrigerator.png";
import imgLabStirrer from "@/assets/Product_Catalogue/lab_stirrer.png";
import imgLaboratoryOven from "@/assets/Product_Catalogue/laboratory_oven.png";
import imgMagneticStirrerWithHotPlate from "@/assets/Product_Catalogue/magnetic_stirrer_with_hot_plate.png";
import imgMicroCentrifuge from "@/assets/Product_Catalogue/micro_centrifuge.png";
import imgMiniCentrifuge from "@/assets/Product_Catalogue/mini_centrifuge.png";
import imgMiniRotaryShaker from "@/assets/Product_Catalogue/mini_rotary_shaker.png";
import imgMuffleFurnace from "@/assets/Product_Catalogue/muffle_furnace.png";
import imgOrbitalShakerIncubator from "@/assets/Product_Catalogue/orbital_shaker_incubator.png";
import imgPortableAutoclave from "@/assets/Product_Catalogue/portable_autoclave.png";
import imgRotaryShaker from "@/assets/Product_Catalogue/rotary_shaker.png";
import imgSerologicalWaterBath from "@/assets/Product_Catalogue/serological_water_bath.png";
import imgStabilityChamber from "@/assets/Product_Catalogue/stability_chamber.png";
import imgUvCabinet from "@/assets/Product_Catalogue/uv_cabinet.png";
import imgVacuumOven from "@/assets/Product_Catalogue/vacuum_oven.png";
import imgVacuumOvenRound from "@/assets/Product_Catalogue/vacuum_oven_round.png";
import imgVerticalAutoclave from "@/assets/Product_Catalogue/vertical_autoclave.png";
import imgWaterBathShaker from "@/assets/Product_Catalogue/water bath shaker.png";
import imgWaterBath from "@/assets/Product_Catalogue/water_bath.png";
import imgWaterStill from "@/assets/Product_Catalogue/water_still.png";

// ── Data ─────────────────────────────────────────────────────────────────────
const categories = [
  "All Products",
  "Autoclaves",
  "Centrifuges",
  "Incubators & Chambers",
  "Ovens & Furnaces",
  "Shakers & Stirrers",
  "Water Baths",
  "Refrigeration",
  "Other Equipment",
];

const products = [
  { name: "Water Still", img: imgWaterStill },
  { name: "Water Bath", img: imgWaterBath },
  { name: "Water Bath Shaker", img: imgWaterBathShaker },
  { name: "Serological Water Bath", img: imgSerologicalWaterBath },
  { name: "Vertical Autoclave", img: imgVerticalAutoclave },
  { name: "Portable Autoclave", img: imgPortableAutoclave },
  { name: "Centrifuge", img: imgCentrifuge },
  { name: "Micro Centrifuge", img: imgMicroCentrifuge },
  { name: "Mini Centrifuge", img: imgMiniCentrifuge },
  { name: "Doctor Centrifuge", img: imgDoctorCentrifuge },
  { name: "Incubator", img: imgIncubator },
  { name: "BOD Incubator", img: imgBodIncubator },
  { name: "Orbital Shaker Incubator", img: imgOrbitalShakerIncubator },
  { name: "Humidity Chamber", img: imgHumidityChamber },
  { name: "Stability Chamber", img: imgStabilityChamber },
  { name: "Laboratory Oven", img: imgLaboratoryOven },
  { name: "Vacuum Oven", img: imgVacuumOven },
  { name: "Vacuum Oven Round", img: imgVacuumOvenRound },
  { name: "Muffle Furnace", img: imgMuffleFurnace },
  { name: "Rotary Shaker", img: imgRotaryShaker },
  { name: "Mini Rotary Shaker", img: imgMiniRotaryShaker },
  { name: "Magnetic Stirrer With Hot Plate", img: imgMagneticStirrerWithHotPlate },
  { name: "Lab Stirrer", img: imgLabStirrer },
  { name: "Heating Mantle", img: imgHeatingMentle },
  { name: "Lab Refrigerator", img: imgLabRefrigerator },
  { name: "Horizontal Quick Freezer", img: imgHorizontalQuickFreezer },
  { name: "Antibiotic Zone Reader", img: imgAntibioticZoneReader },
  { name: "UV Cabinet", img: imgUvCabinet },
  { name: "Barnsted Pattern WS", img: imgBarnstedPatternWS },
];

function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Products — Anil Scientific Co." },
      {
        name: "description",
        content:
          "Browse Anil Scientific's full range of laboratory instruments including autoclaves, centrifuges, incubators, ovens, shakers, and more.",
      },
    ],
  }),
  component: ProductsIndexPage,
});

function ProductsIndexPage() {
  return (
    <Layout>
      <div className="grid w-full grid-cols-12 gap-8 px-8 py-10">
        {/* Sidebar */}
        <aside className="col-span-12 md:col-span-3">
          <h2
            className="mb-5 text-xl font-bold tracking-widest"
            style={{ color: "var(--brand-blue)", fontFamily: "Georgia, serif" }}
          >
            PRODUCTS
          </h2>
          <ul className="space-y-3 text-sm text-slate-700">
            {categories.map((c) => (
              <li
                key={c}
                className="cursor-pointer transition-colors hover:text-slate-900 hover:font-medium"
              >
                {c}
              </li>
            ))}
          </ul>
        </aside>

        {/* Product grid */}
        <section className="col-span-12 md:col-span-9">
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
            {products.map((product) => (
              <Link
                key={product.name}
                to="/products/$slug"
                params={{ slug: slugify(product.name) }}
                className="flex flex-col items-center rounded-xl bg-slate-100 p-5 shadow-sm transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
              >
                <div className="flex h-52 w-full items-center justify-center">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <span className="mt-4 text-center text-base font-bold text-slate-800">
                  {product.name}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
