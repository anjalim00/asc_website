import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";

// ── Product catalogue images for dynamic lookup ──────────────────────────────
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

// ── Products List ────────────────────────────────────────────────────────────
const productsList = [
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

export const Route = createFileRoute("/products/$slug")({
  component: ProductDetail,
});

function ProductDetail() {
  const { slug } = Route.useParams();

  // Find matching product or fallback to first
  const product = productsList.find((p) => slugify(p.name) === slug) || productsList[0];

  return (
    <Layout>
      <div className="w-full px-12 py-8">
        {/* Breadcrumbs */}
        <div className="text-sm font-bold tracking-wider text-slate-800">
          <Link to="/products" className="hover:underline">
            PRODUCTS
          </Link>{" "}
          &gt; {product.name.toUpperCase()}
        </div>

        {/* Details Grid */}
        <div className="mt-8 grid grid-cols-1 gap-12 md:grid-cols-2">
          {/* Product Image Area */}
          <div className="flex h-[420px] items-center justify-center rounded-2xl bg-slate-100 p-8 shadow-sm">
            <img
              src={product.img}
              alt={product.name}
              className="max-h-full max-w-full object-contain scale-[1.5]"
            />
          </div>

          {/* Product Information Area */}
          <div className="flex flex-col justify-start">
            <h1 className="text-5xl font-black text-black tracking-tight leading-none">
              {product.name}
            </h1>
            <p className="mt-8 text-lg font-bold leading-relaxed text-black text-justify">
              asdf gahcbnskdc sjdicjif kjdsjosdfciwe sidjisdjs kjdkcjsidjce
              ksjicjsdcpsc mddmw efksd cospd vposi nkjrf kdnc knkjdh csjd
              sdilcjspo dhva lfjfpweo sdcopspjvd lijeofl.w c;psdc[a SDOJCOJOJ
              vskjvjo pwefm,z yug alebfb kjndc ljcso ifweof jlkeef akmciah
              idcalksdsm fa csjcp hiufpw jwe fjadyyvge kdnchsdod
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
