import expertsImage from "../../assets/optimized/experts.webp";

const OurExperts = () => {
  return (
    <section
      aria-labelledby="our-experts-heading"
      className="w-full overflow-hidden"
    >
      {/* =====================================================
          HEADER
      ====================================================== */}

      <section
        className="
          w-full
          overflow-hidden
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

    grid-cols-1

    px-4
    pb-20

    sm:px-6

    md:px-8

    lg:grid-cols-[clamp(149px,21vw,302px)_minmax(0,1fr)]
    lg:px-10

    xl:px-12
  "
        >
          {/* =================================================
      LEFT DECORATIVE AREA
  ================================================== */}

          <div
            className="
      relative
      h-[74px]
      w-[150px]

      sm:h-[80px]

      md:h-[110px]
      md:w-[149px]

      lg:h-[110px]
      lg:w-full
    "
          >
            {/* Horizontal Line */}
            <span
              aria-hidden="true"
              className="
        absolute
        left-0
        top-[21px]

        h-[2px]
        w-[150px]

        bg-black/50

        md:top-[32px]
        md:w-full
      "
            />

            {/* Vertical Line */}
            <span
              aria-hidden="true"
              className="
        absolute
        left-[108px]
        top-0

        h-[67px]
        w-[2px]

        bg-black/50

        md:h-[110px]

        lg:left-[75%]
      "
            />

            {/* Badge */}
            <div
              className="
        absolute
        left-[2px]
        top-[32px]
        z-10

        inline-flex
        min-h-[20px]
        max-w-max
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
        text-[10px]
        font-semibold
        leading-none
        tracking-normal
        text-[#1E1E1E]

        md:top-[42px]
        md:px-[7px]
        md:text-[8px]

        lg:top-[50px]
        lg:px-[7px]
        lg:py-[7px]
        lg:text-[clamp(8px,1.11vw,16px)]
      "
            >
              <span
                className="
          block
          h-[7px]
          w-[7px]
          min-h-[7px]
          min-w-[7px]
          shrink-0
          rounded-full
          bg-[#1E1E1E]

          lg:h-[8px]
          lg:w-[8px]
          lg:min-h-[8px]
          lg:min-w-[8px]
        "
              />

              <span>The Team</span>
            </div>
          </div>

          {/* =================================================
      MAIN HEADER
  ================================================== */}

          <div
            className="
      relative
      z-10
      w-full
      pt-[10px]

      md:pt-[45px]

      lg:pt-[clamp(45px,3.75vw,54px)]
    "
          >
            <h2
              id="our-experts-heading"
              className="
        m-0
        w-full
        p-0

        font-['Playfair_Display']
        text-[25px]
        font-bold
        leading-[1.12]
        tracking-normal
        text-black

        sm:text-[27px]

        md:text-[30px]

        lg:text-[clamp(25px,3.35vw,48px)]
        lg:leading-[1.20]
      "
            >
              <span
                className="
          block
          lg:whitespace-nowrap
        "
              >
                About <span className="text-[#CAA05C]">the Founders</span>
              </span>
            </h2>
          </div>
        </div>
      </section>

      {/* =====================================================
          EXPERTS — ALTERNATING TWO-ROW LAYOUT
      ====================================================== */}
      <div className="w-full bg-[#F7F7F7] pb-10 sm:pb-14 lg:pb-20">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-8 px-4 sm:px-6 md:gap-[15px] md:px-[5%] lg:gap-10 xl:px-12">
          {/* ROW 1: Ujwal details on the left, image on the right */}
          <article className="grid grid-cols-1 items-start gap-5 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] md:gap-[10%]">
            <div className="min-w-0 pt-1">
              <h3 className="m-0 font-['Playfair_Display'] text-[28px] font-semibold leading-[1.12] tracking-[-0.5px] text-black sm:text-[32px] md:text-[clamp(25px,3.5vw,42px)]">
                Ar. Ujwal Nimgade
              </h3>
              <p className="mb-0 mt-[6px] font-[Arial,sans-serif] text-[11px] font-normal uppercase leading-[1.2] text-black sm:text-[12px]">
                PRINCIPAL ARCHITECT
              </p>
              <div className="mt-[9px] space-y-[10px] font-[Arial,sans-serif] text-[12px] font-normal leading-[1.2] text-black sm:text-[13px] sm:leading-[1.35] lg:text-[14px] lg:leading-[1.4]">
                <p className="m-0">
                  With over 17 years of professional experience and a diverse
                  portfolio of projects across India, the founder of Strokes
                  Design Studio brings a deep passion for architecture and a
                  strong commitment to design excellence.
                </p>
                <br />
                <p className="m-0">
                  His approach to architecture is driven by a keen interest in
                  exploring spaces, understanding their context and translating
                  ideas into meaningful built environments. With a strong
                  emphasis on conceptual development, spatial planning and
                  meticulous detailing, he strives to create architecture that
                  is distinctive, functional and timeless.
                </p>
                <br />
                <p className="m-0">
                  He believes that great architecture goes beyond aesthetics; it
                  is about understanding people, responding to the environment
                  and creating spaces that enrich everyday experiences. His
                  ability to balance creative vision with practical
                  functionality, combined with a personalised and client-centric
                  approach, lends each project its own identity.
                </p>
                <br />
                <p className="m-0">
                  Through SDS, he continues to explore innovative design
                  possibilities, bringing together creativity, technical
                  precision and a genuine love for architecture.
                </p>
              </div>
            </div>
            <div className="w-full max-w-[430px] justify-self-center overflow-hidden rounded-[14px] md:justify-self-end">
              <img
                src={expertsImage}
                alt="Ar. Ujwal Nimgade and Id. Bhuvaneshwari Nimgade in their studio"
                loading="lazy"
                decoding="async"
                className="block aspect-[1.05/1] w-full object-cover object-center"
              />
            </div>
          </article>

          {/* ROW 2: Image on the left, Bhuvaneshwari details on the right */}
          <article className="grid grid-cols-1 items-start gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] md:gap-[10%]">
            <div className="order-2 w-full max-w-[430px] justify-self-center overflow-hidden rounded-[14px] md:order-1 md:justify-self-start">
              <img
                src={expertsImage}
                alt="Id. Bhuvaneshwari Nimgade and Ar. Ujwal Nimgade in their studio"
                loading="lazy"
                decoding="async"
                className="block aspect-[1.05/1] w-full object-cover object-center"
              />
            </div>
            <div className="order-1 min-w-0 pt-1 md:order-2">
              <h3 className="m-0 font-['Playfair_Display'] text-[28px] font-semibold leading-[1.12] tracking-[-0.5px] text-black sm:text-[32px] md:text-[clamp(25px,3.5vw,42px)]">
                ID Bhuvaneshwari Nimgade
              </h3>
              <p className="mb-0 mt-[6px] font-[Arial,sans-serif] text-[11px] font-normal uppercase leading-[1.2] text-black sm:text-[12px]">
                PRINCIPAL DESIGNER | CO-FOUNDER, SDS
              </p>
              <div className="m-0 mt-[16px] font-[Arial,sans-serif] text-[12px] font-normal leading-[1.2] text-black sm:text-[13px] sm:leading-[1.35] lg:text-[14px] lg:leading-[1.4]">
                <p className="m-0">
                  As Co-Founder and Principal Designer of Strokes Design Studio,
                  Bhuvaneshwari brings extensive experience in the
                  conceptualisation and development of residential, retail,
                  commercial and hospitality interior projects.
                </p>
                <br />
                <p className="m-0">
                  With a strong passion for interior design, her expertise lies
                  in transforming spaces through intelligent space planning,
                  creative concepts and thoughtful detailing. She approaches
                  every project with a keen understanding of spatial
                  relationships, functionality, aesthetics, materials, textures
                  and lighting, ensuring that every element contributes to a
                  cohesive design experience.
                </p>
                <br />
                <p className="m-0">
                  Her design sensibility is versatile, allowing her to explore
                  diverse styles ranging from traditional, rustic and vernacular
                  expressions to contemporary and ultra-modern interiors. She
                  believes that successful interior design goes beyond visual
                  appeal; it is about creating spaces that respond to the
                  client's lifestyle, functional needs and individual
                  aspirations.
                </p>
                <br />
                <p className="m-0">
                  Her personalised and detail-oriented approach brings together
                  creativity and practicality, resulting in interiors that are
                  distinctive, harmonious and timeless. Through SDS, she strives
                  to create meaningful interior environments that enhance the
                  way people experience and interact with spaces.
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default OurExperts;
