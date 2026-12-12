import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import hero1 from "../../assets/optimized/hero-1.webp";
import hero2 from "../../assets/optimized/hero-2.webp";
import hero3 from "../../assets/optimized/hero-3.webp";
import hero4 from "../../assets/optimized/hero-4.webp";
import interiorText from "../../assets/optimized/Interior.webp";

const slides = [hero1, hero2, hero3, hero4];

const HeroSlider = () => {
  const sectionRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = !("IntersectionObserver" in window);
    let interval = null;
    const update = () => {
      if (visible && !document.hidden && !reducedMotion.matches) {
        if (interval === null)
          interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
          }, 5000);
      } else if (interval !== null) {
        clearInterval(interval);
        interval = null;
      }
    };
    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            update();
          })
        : null;
    if (sectionRef.current) observer?.observe(sectionRef.current);
    document.addEventListener("visibilitychange", update);
    reducedMotion.addEventListener("change", update);
    update();
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", update);
      reducedMotion.removeEventListener("change", update);
      if (interval !== null) clearInterval(interval);
    };
  }, []);
  const previousSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="
        relative
        h-[520px]
        w-full
        overflow-hidden
        bg-black

        sm:h-[560px]
      "
    >
      <div className="absolute inset-0 overflow-hidden">
        {/* =====================================================
            SLIDES
        ====================================================== */}

        {slides.map((image, index) => {
          const offset = index - currentSlide;

          return (
            <div
              key={index}
              aria-hidden="true"
              className="
                absolute
                inset-0
                h-full
                w-full
                overflow-hidden
                transition-transform
                duration-700
                ease-in-out
              "
              style={{
                transform: `translateX(${offset * 100}%)`,
              }}
            >
              <img
                src={image}
                sizes="(max-width: 768px) 1440px, (max-width: 1920px) 100vw, 1920px"
                fetchPriority={index === currentSlide ? "high" : "low"}
                loading={index === currentSlide ? "eager" : "lazy"}
                decoding="async"
                alt=""
                draggable="false"
                className="
                  block
                  h-full
                  w-full
                  object-cover
                "
              />

              {/* Dark Overlay */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-black/35"
              />
            </div>
          );
        })}
      </div>

      {/* =====================================================
    BOTTOM INTERIOR TYPOGRAPHY IMAGE
    CENTERED HORIZONTALLY
====================================================== */}

      <div
        className="
    pointer-events-none
    absolute
    bottom-[-2px]
    left-1/2
    z-[10]
    w-full
    -translate-x-1/2
    overflow-hidden
    flex
    justify-center
  "
      >
        <img
          src={interiorText}
          alt=""
          aria-hidden="true"
          draggable="false"
          className="
      block
      h-auto
      w-full
      max-w-[950px]
      object-contain
      object-bottom
      opacity-90
    "
        />
      </div>

      {/* =====================================================
          HERO CONTENT
      ====================================================== */}

      <div className="pointer-events-none absolute inset-0 z-20">
        <div
          className="
            mx-auto
            flex
            h-full
            w-full
            max-w-[1422px]
            items-center
            px-6

            sm:px-10

            md:px-14

            lg:px-[7%]
          "
        >
          <div className="pointer-events-auto max-w-[850px]">
            {/* SMALL HEADING */}

            <p
              className="
                mb-4
                font-sans
                text-[15px]
                font-medium
                text-white

                sm:text-[16px]

                md:mb-5
                md:text-[17px]
              "
            >
              Fast and Reliable
            </p>

            {/* MAIN HEADING */}

            <h1
              className="
                max-w-[850px]
                font-sans
                text-[42px]
                font-bold
                leading-[0.98]
                tracking-[-1.5px]
                text-white

                sm:text-[52px]

                md:text-[62px]
              "
            >
              Throughtful Spaces Timeless
              <br />
              Design Meaningful Experiences
            </h1>

            {/* DESCRIPTION + BUTTON */}

            <div className="lg:ml-[6.25rem]">
              <p
                className="
                  mt-7
                  max-w-[610px]
                  font-serif
                  text-[15px]
                  font-bold
                  leading-[1.35]
                  text-white

                  sm:text-[16px]

                  md:mt-8
                  md:text-[17px]
                "
              >
                Whether it's your home, office, or a commercial project,
                <br className="hidden sm:block" />
                we are always dedicated to bringing your vision to life.
              </p>

              {/* CTA BUTTON */}

              <Link
                to="/contact"
                className="
                  mt-7
                  inline-flex
                  min-h-[48px]
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[#CAA05C]
                  pl-5
                  pr-1
                  font-sans
                  text-[15px]
                  font-semibold
                  text-white
                  transition-colors
                  duration-300
                  hover:bg-[#DAC322]
                  hover:text-[#000000]

                  sm:mt-8
                  sm:text-[16px]
                "
              >
                <span>Make a discovery call</span>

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
        </div>
      </div>

      {/* =====================================================
          PREVIOUS BUTTON
      ====================================================== */}

      <button
        type="button"
        onClick={previousSlide}
        aria-label="Previous slide"
        className="
          absolute
          left-1
          top-1/2
          z-30
          flex
          h-12
          w-12
          -translate-y-1/2
          cursor-pointer
          items-center
          justify-center
          text-white/80
          transition-colors
          hover:text-white

          sm:left-3

          md:left-5
        "
      >
        <svg
          viewBox="0 0 24 24"
          className="h-8 w-8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M15 5L8 12L15 19" />
        </svg>
      </button>

      {/* =====================================================
          NEXT BUTTON
      ====================================================== */}

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="
          absolute
          right-1
          top-1/2
          z-30
          flex
          h-12
          w-12
          -translate-y-1/2
          cursor-pointer
          items-center
          justify-center
          text-white/80
          transition-colors
          hover:text-white

          sm:right-3

          md:right-5
        "
      >
        <svg
          viewBox="0 0 24 24"
          className="h-8 w-8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M9 5L16 12L9 19" />
        </svg>
      </button>
    </section>
  );
};

export default HeroSlider;
