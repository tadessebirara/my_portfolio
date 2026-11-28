import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  ArrowRight,
  Terminal,
  ShieldCheck,
  CheckCircle2,
  User,
} from "lucide-react";

import MyCV from "./CVModal";

// ========================================
// CONFIGURATION
// ========================================

const heroImages = [
  "/images/hero/myimage.png",
  // "/images/hero/myphoto.png",
  "/images/hero/profile.jpg",
  "/images/hero/mypicture.png",
  "/images/hero/smart1.png",
  "/images/hero/swot.png",
  "/images/hero/problem.png",
];

const IMAGE_INTERVAL = 3000;
const IMAGE_TRANSITION_DURATION = 1.2;

// ========================================
// HERO COMPONENT
// ========================================

const Hero: React.FC = () => {
  const [activeImage, setActiveImage] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  // ========================================
  // PRELOAD IMAGES
  // ========================================

  useEffect(() => {
    heroImages.forEach((src) => {
      const image = new Image();
      image.src = src;
    });
  }, []);

  // ========================================
  // INFINITE AUTOMATIC SLIDESHOW
  // ========================================

  useEffect(() => {
    if (heroImages.length <= 1) return;

    const interval = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % heroImages.length);
    }, IMAGE_INTERVAL);

    return () => window.clearInterval(interval);
  }, []);

  // ========================================
  // IMAGE ERROR HANDLING
  // ========================================

  const handleImageError = (index: number) => {
    setFailedImages((previous) => ({
      ...previous,
      [index]: true,
    }));
  };

  // ========================================
  // IMAGE SELECTION
  // ========================================

  const selectImage = (index: number) => {
    setActiveImage(index);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#080b12] px-6 pb-20 pt-32 text-white md:px-12 lg:px-20"
    >
      {/* BACKGROUND */}

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-20 h-72 w-72 rounded-full bg-blue-600/10 blur-[120px]" />

        <div className="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-cyan-500/10 blur-[130px]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:55px_55px]" />
      </div>

      {/* ORIGINAL HERO GRID WIDTH */}

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        {/* ========================================
            LEFT CONTENT
        ======================================== */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          {/* AVAILABILITY */}

          <div className="inline-flex items-center gap-3 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>

            <span className="text-xs font-medium tracking-wide text-emerald-300">
              Available for Opportunities
            </span>
          </div>

          {/* INTRODUCTION */}

          <div className="space-y-5">
            <p className="font-mono text-sm tracking-widest text-cyan-400">
              HELLO, I'M TADESSE BIRARA
            </p>

            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Architecting{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Enterprise Software
              </span>{" "}
              That Scales.
            </h1>

            <p className="max-w-xl text-base leading-8 text-gray-400 md:text-lg">
              Full-Stack Software Engineer focused on building practical,
              scalable, and user-centered digital solutions through modern
              technologies and thoughtful system design.
            </p>
          </div>

          {/* ACTION BUTTONS */}

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-lg bg-cyan-500 px-6 py-3.5 text-sm font-semibold text-[#06111b] transition hover:bg-cyan-400"
            >
              Contact Me
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-cyan-400/40 hover:bg-white/[0.08]"
            >
              <Terminal size={17} />
              View Projects
            </a>

            <MyCV />
          </div>

          {/* SKILLS */}

          <div className="flex flex-wrap gap-6 border-t border-white/10 pt-7">
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <ShieldCheck size={17} className="text-cyan-400" />
              Secure Development
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-400">
              <CheckCircle2 size={17} className="text-cyan-400" />
              Scalable Solutions
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-400">
              <User size={17} className="text-cyan-400" />
              User Focused
            </div>
          </div>
        </motion.div>

        {/* ========================================
            RIGHT PROFILE IMAGE SLIDESHOW
            ORIGINAL WIDTH PRESERVED
        ======================================== */}

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto w-full max-w-md"
        >
          {/* IMAGE GLOW */}

          <div className="absolute -inset-5 rounded-3xl bg-gradient-to-br from-cyan-500/20 to-blue-600/10 blur-2xl" />

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#101722] p-3 shadow-2xl">
            {/* IMAGE CONTAINER */}

            <div className="relative h-[420px] overflow-hidden rounded-xl bg-[#151f2d]">
              {/* SMOOTH CROSSFADE ANIMATION */}

              {heroImages.map(
                (src, index) =>
                  !failedImages[index] && (
                    <AnimatePresence key={src}>
                      {activeImage === index && (
                        <motion.img
                          key={src}
                          src={src}
                          alt={`Tadesse Birara - Profile image ${index + 1}`}
                          onError={() => handleImageError(index)}
                          className="absolute inset-0 h-full w-full object-cover object-center"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{
                            opacity: {
                              duration: IMAGE_TRANSITION_DURATION,
                              ease: "easeInOut",
                            },
                          }}
                          style={{
                            willChange: "opacity",
                          }}
                        />
                      )}
                    </AnimatePresence>
                  ),
              )}

              {/* FALLBACK */}

              {failedImages[activeImage] && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <User size={90} className="text-gray-600" />
                </div>
              )}

              {/* PROFILE IMAGE LABEL */}

              <div className="absolute bottom-4 left-4 right-4 z-10 rounded-xl border border-white/10 bg-[#080b12]/90 p-4 backdrop-blur-md">
                <p className="text-lg font-semibold text-white">
                  Tadesse Birara
                </p>

                <p className="mt-1 text-sm text-cyan-400">
                  Full-Stack Software Engineer
                </p>
              </div>

              {/* IMAGE INDICATORS */}

              {heroImages.length > 1 && (
                <div className="absolute bottom-28 left-0 right-0 z-20 flex justify-center gap-2">
                  {heroImages.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => selectImage(index)}
                      aria-label={`Show image ${index + 1}`}
                      aria-current={activeImage === index ? "true" : undefined}
                      className={`h-2 rounded-full transition-all duration-500 ${
                        activeImage === index
                          ? "w-7 bg-cyan-400"
                          : "w-2 bg-white/50 hover:bg-white"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* FLOATING LABEL */}

          <div className="absolute -right-5 top-10 rounded-lg border border-cyan-400/20 bg-[#101722] px-4 py-3 shadow-xl sm:-right-10">
            <p className="text-xs text-gray-400">Focused on</p>

            <p className="mt-1 text-sm font-semibold text-cyan-300">
              Software Engineering
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
