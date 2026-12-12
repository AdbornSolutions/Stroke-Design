import GalleryImage from "../Gallery/GalleryImage";
import { Link } from "react-router-dom";
import { useState } from "react";

import image1 from "../../assets/optimized/hero-2.webp";
import image2 from "../../assets/optimized/hero-3.webp";
import image3 from "../../assets/optimized/hero-4.webp";

const services = [
  {
    number: "01",
    tag: "Kitchens",
    title: (
      <>
        A Modern <br />
        Modular Kitchen
      </>
    ),
    description: "Clean Lines, Premium Materials, Effortless Style",
    image: image1,
    aspectRatio: 1.990668740279938,
    link: "/about",
  },
  {
    number: "02",
    tag: "2BHK",
    title: (
      <>
        Modern 2BHK
        <br />
        Interiors
      </>
    ),
    description: "Clean Lines, Warm Textures, Modern Comfort",
    image: image2,
    aspectRatio: 1.990668740279938,
    link: "/about",
  },
  {
    number: "03",
    tag: "3BHK",
    title: (
      <>
        Permium 3BHK
        <br />
        Interiors
      </>
    ),
    description: "Clean Lines, Warm Textures, Modern Comfort",
    image: image3,
    aspectRatio: 1.990668740279938,
    link: "/about",
  },
];

const serviceNavigation = [
  { label: "Architecture", items: [
    { label: "Residential", to: "/residential" }, { label: "Commercial", to: "/commercial" },
    { label: "Hospitality", to: "/services" }, { label: "Institutional", to: "/services" }, { label: "Industrial", to: "/services" },
  ] },
  { label: "Interior Design", items: [
    { label: "Apartments", to: "/interior" }, { label: "Offices & corporate spaces", to: "/commercial" },
    { label: "Boutique cafes", to: "/commercial" }, { label: "Banquets", to: "/commercial" }, { label: "Clinics & wellness", to: "/commercial" },
  ] },
  { label: "Master Planning / Renovation", items: [
    { label: "Government projects", to: "/services" }, { label: "Wildlife projects", to: "/services" }, { label: "Renovation", to: "/renovation" },
  ] },
];
const ServiceSection1 = () => {
  const [openDropdown, setOpenDropdown] = useState(null);

  return (
    <section
      id="services"
      className="
        relative
        w-full
        overflow-visible
        bg-[#F7F7F7]
        px-4
        py-[20px]
        pb-[30px]

        sm:px-6
        sm:py-[25px]

        md:px-[38px]
        md:py-[30px]
        md:pb-[35px]

        lg:px-10
        lg:py-[30px]
        lg:pb-[24px]
      "
    >
      <div
        className="
    relative
    mx-auto
    grid
    w-full
    max-w-[1400px]
    items-start

    px-4
    py-[20px]
    pb-[30px]

    sm:px-6

    md:px-8
    md:py-[30px]
    md:pb-[25px]

    lg:px-10
    lg:grid-cols-[clamp(220px,22%,305px)_minmax(0,1fr)_clamp(280px,30%,390px)]
    lg:pb-[34px]

    xl:px-12
  "
      >
        {/* =====================================================
      LEFT DECORATIVE AREA
  ====================================================== */}

        <div
          className="
      relative
      hidden
      h-[115px]
      w-full

      lg:block
    "
        >
          {/* Horizontal Line */}
          <div
            className="
        absolute
        left-0
        top-[33px]
        h-px
        w-full
        bg-[#BDBDBD]
      "
          />

          {/* Vertical Line */}
          <div
            className="
        absolute
        left-[72%]
        top-0
        h-[112px]
        w-px
        bg-[#C6C6C6]
      "
          />

          {/* Our Services Badge */}
          <div
            className="
        absolute
        left-[1px]
        top-[42px]
        z-10

        inline-flex
        items-center
        justify-center
        gap-[5px]

        whitespace-nowrap
        rounded-full

        border
        border-[#CAA05C]

        bg-white

        px-[9px]
        py-[5px]

        font-['Playfair_Display']
        text-[14px]
        font-semibold
        leading-none
        text-[#1E1E1E]
      "
          >
            <span
              className="
          block
          h-[8px]
          w-[8px]
          shrink-0
          rounded-full
          bg-[#111111]
        "
            />

            <span>Our Services</span>
          </div>
        </div>

        {/* =====================================================
      MOBILE DECORATIVE AREA
  ====================================================== */}

        <div
          className="
      relative
      block
      h-[75px]
      w-full
      max-w-[150px]

      lg:hidden
    "
        >
          {/* Horizontal Line */}
          <div
            className="
        absolute
        left-[-16px]
        top-[21px]
        h-px
        w-[calc(100%+16px)]
        bg-[#BDBDBD]

        min-[481px]:left-[-20px]
        min-[481px]:w-[170px]
      "
          />

          {/* Vertical Line */}
          <div
            className="
        absolute
        left-[106px]
        top-0
        h-[67px]
        w-px
        bg-[#C6C6C6]
    "
          />

          {/* Badge */}
          <div
            className="
        absolute
        left-0
        top-[32px]
        z-10

        inline-flex
        items-center
        justify-center
        gap-[5px]

        whitespace-nowrap
        rounded-full

        border
        border-[#CAA05C]

        bg-white

        px-[8px]
        py-[4px]

        font-['Playfair_Display']
        text-[11px]
        font-semibold
        leading-none
        text-[#1E1E1E]

        min-[481px]:text-[12px]
      "
          >
            <span
              className="
          block
          h-[7px]
          w-[7px]
          shrink-0
          rounded-full
          bg-[#111111]
        "
            />

            <span>Our Services</span>
          </div>
        </div>

        {/* =====================================================
      MAIN HEADING
  ====================================================== */}

        <div
          className="
      w-full
      pt-[11px]

      lg:col-start-2
      lg:pt-[43px]
      lg:pr-[20px]
    "
        >
          <h2
            className="
        m-0
        p-0

        font-['Playfair_Display']
        text-[25px]
        font-bold
        leading-[1.18]
        tracking-normal
        text-black

        sm:text-[27px]
        md:text-[30px]

        lg:text-[clamp(34px,3.15vw,48px)]
        lg:leading-[1.12]
      "
          >
            {/* First Line */}
            <span
              className="
          block
          whitespace-normal

          lg:whitespace-nowrap
        "
            >
              Explore our
            </span>

            {/* Second Line */}
            <span
              className="
          block
          whitespace-normal
          text-[#CAA05C]

          lg:whitespace-nowrap
        "
            >
              comprehensive services
            </span>
          </h2>
        </div>

        {/* =====================================================
      DESCRIPTION
  ====================================================== */}

        <div
          className="
      w-full
      pt-[24px]

      lg:col-start-3
      lg:pt-[111px]
    "
        >
          <p
            className="
        m-0
        w-full
        max-w-[500px]

        font-[Arial,sans-serif]
        text-[14px]
        font-normal
        leading-[1.3]
        tracking-normal
        text-black

        sm:text-[15px]

        lg:max-w-[330px]
        lg:text-[clamp(12px,1.05vw,16px)]
        lg:leading-[1.15]
      "
          >
            We specialize in transforming visions into reality. Explore our
            portfolio of innovative architectural and interior design projects
            crafted with precision.
          </p>
        </div>
      </div>

      {/* =====================================================
          STACKING SERVICES CARDS
          ====================================================== */}

      <div
        className="
          relative
          isolate
          mx-auto
          w-full
          max-w-[1400px]

          px-4
          pb-[60px]

          sm:px-5

          md:px-6
          md:pb-[80px]

          lg:px-5
          lg:pb-[100px]

          min-[1441px]:max-w-[1700px]
          min-[1441px]:px-[30px]
        "
      >
        <div className="flex w-full flex-wrap items-center justify-start gap-3 pb-[12px] pt-[18px] md:pt-[10px] lg:pt-[8px]">
          {serviceNavigation.map((item) => (
            <div key={item.label} className="group relative">
              <button
                type="button"
                aria-expanded={openDropdown === item.label}
                onClick={() => setOpenDropdown((current) => current === item.label ? null : item.label)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#CFA45E] bg-transparent px-[10px] py-[6px] font-['Playfair_Display'] text-[14px] font-semibold text-black transition-colors hover:bg-[#CFA45E] hover:text-white sm:text-[16px]"
              >
                {item.label}
                <svg className={`h-3 w-3 transition-transform ${openDropdown === item.label ? "rotate-180" : ""}`} viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="m2 4 4 4 4-4" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
              {openDropdown === item.label && (
                <ul className="absolute left-0 top-full z-40 mt-2 min-w-[220px] space-y-2 rounded-xl border border-[#CAA05C] bg-white p-4 font-[Arial,sans-serif] text-[14px] text-black shadow-lg">
                  {item.items.map((entry) => (
                    <li key={entry.label}>
                      <Link className="block rounded px-2 py-1 hover:bg-[#F7F7F7] hover:text-[#9B763A]" to={entry.to} onClick={() => setOpenDropdown(null)}>
                        {entry.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {services.map((service, index) => (
          <div
            key={service.number}
            className="
              group
              sticky
              top-[10px]

              flex
              h-[50vh]
              min-h-[470px]
              w-full

              flex-col
              items-start
              justify-end

              overflow-hidden
              rounded-[16px]

              bg-cover
              bg-center
              bg-no-repeat

              p-[18px]

              shadow-[0_25px_60px_rgba(0,0,0,0.20)]

              transition-transform
              duration-500

              sm:top-[10px]

              md:top-[15px]
              md:h-[80vh]
              md:min-h-[600px]
              md:rounded-[18px]
              md:p-[32px]

              lg:top-[20px]
              lg:h-[90vh]
              lg:min-h-[650px]
              lg:rounded-[22px]
              lg:p-[40px]
            "
            style={{
              zIndex: index + 1,
            }}
          >
            <GalleryImage aspectRatio={service.aspectRatio}
              src={service.image}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="
                pointer-events-none
                absolute
                inset-0
                h-full
                w-full
                object-cover
                object-center
              "
            />

            {/* =================================================
                DARK GRADIENT
            ================================================== */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute
                inset-0
                z-[1]

                bg-gradient-to-t
                from-black/[0.78]
                via-black/[0.45]
                via-[28%]
                to-transparent
                to-[80%]
              "
            />

            {/* =================================================
                TOP TAG
            ================================================== */}

            <span
              className="
                absolute
                left-[18px]
                top-[18px]
                z-[3]

                inline-flex
                items-center
                justify-center

                rounded-full
                border
                border-[#CAA05C]

                bg-black/[0.12]

                px-[14px]
                py-[7px]

                font-[Arial,sans-serif]
                text-[12px]
                font-normal
                leading-[1.2]
                text-white

                md:left-[26px]
                md:top-[26px]
                md:px-[16px]
                md:py-[8px]
                md:text-[14px]

                lg:left-[32px]
                lg:top-[32px]
                lg:px-[18px]
                lg:py-[8px]
            "
            >
              {service.tag}
            </span>

            {/* =================================================
                NUMBER
            ================================================== */}

            <span
              className="
                absolute
                right-[18px]
                top-[20px]
                z-[3]

                font-[Arial,sans-serif]
                text-[26px]
                font-bold
                leading-none
                text-white

                md:right-[26px]
                md:top-[26px]
                md:text-[32px]

                lg:right-[32px]
                lg:top-[26px]
                lg:text-[38px]
            "
            >
              {service.number}
            </span>

            {/* =================================================
                CARD CONTENT
            ================================================== */}

            <div
              className="
                relative
                z-[3]

                w-full
                max-w-full

                text-left

                md:max-w-[520px]

                lg:max-w-[590px]
            "
            >
              {/* Heading */}
              <h3
                className="
                  m-0
                  mb-[8px]
                  p-0

                  font-['Playfair_Display']
                  text-[25px]
                  font-bold
                  leading-[1.15]
                  text-white

                  sm:text-[27px]

                  md:mb-[12px]
                  md:text-[38px]
                  md:leading-[1.12]

                  lg:text-[44px]
                "
              >
                {service.title}
              </h3>

              {/* Description */}
              <p
                className="
                  m-0
                  mb-[16px]
                  p-0

                  font-[Arial,sans-serif]
                  text-[12.5px]
                  font-normal
                  leading-[1.5]
                  text-[#f1efe9]

                  md:mb-[22px]
                  md:text-[13px]

                  lg:text-[15px]
                  lg:leading-[1.6]
                "
              >
                {service.description}
              </p>

              {/* CTA */}
              <Link
                to={service.link}
                className="
    mt-7
    inline-flex
    min-h-[48px]
    items-center
    justify-center
    rounded-full
    border
    border-[#CAA05C]
    font-sans
    text-[15px]
    font-semibold
    text-white
    no-underline
    transition-colors
    duration-300
    hover:bg-[#DAC322]
    hover:text-[#000000]

    pl-5
    pr-1

    sm:mt-8
    sm:text-[16px]
  "
              >
                <span>Explore services</span>

                <span
                  className="
      ml-3
      flex
      h-[39px]
      w-[39px]
      shrink-0
      items-center
      justify-center
      rounded-full
      bg-white
    "
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    focusable="false"
                    className="
        h-[27px]
        w-[27px]
        fill-none
        stroke-black
        stroke-[2]
      "
                  >
                    <path d="M5 12h13" />
                    <path d="M13 6l6 6-6 6" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServiceSection1;
