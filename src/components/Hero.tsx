import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Flame, Swords } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import heroBg from "@/assets/hero-bg.jpg";

gsap.registerPlugin(ScrollTrigger);

const EMBER_COUNT = 25;
const SMOKE_COUNT = 8;

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const slashRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const moonY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const cloudsY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Split title into individual characters
      if (titleRef.current) {
        const text = titleRef.current.innerText;
        titleRef.current.innerHTML = "";
        const chars: HTMLSpanElement[] = [];

        text.split("").forEach((char) => {
          const span = document.createElement("span");
          span.textContent = char === " " ? "\u00A0" : char;
          span.style.display = "inline-block";
          span.style.opacity = "0";
          // Color the year digits with primary
          if (/\d/.test(char)) {
            span.classList.add("text-primary");
          }
          titleRef.current!.appendChild(span);
          chars.push(span);
        });

        // Staggered character reveal with katana-style motion
        gsap.fromTo(
          chars,
          {
            opacity: 0,
            y: 80,
            rotateX: -90,
            scale: 0.6,
            filter: "blur(12px)",
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.8,
            stagger: 0.06,
            delay: 0.8,
            ease: "back.out(1.4)",
            onComplete: () => {
              // Katana slash after letters land
              if (slashRef.current) {
                gsap.fromTo(
                  slashRef.current,
                  { x: "-110%", opacity: 1 },
                  {
                    x: "110%",
                    duration: 0.5,
                    ease: "power2.inOut",
                  }
                );
              }
            },
          }
        );
      }

      // Split subtitle into words
      if (subtitleRef.current) {
        const words = subtitleRef.current.innerText.split(" ");
        subtitleRef.current.innerHTML = "";

        const wordSpans: HTMLSpanElement[] = [];
        words.forEach((word, i) => {
          const span = document.createElement("span");
          span.textContent = word;
          span.style.display = "inline-block";
          span.style.opacity = "0";
          span.style.marginRight = "0.35em";
          subtitleRef.current!.appendChild(span);
          wordSpans.push(span);
        });

        gsap.fromTo(
          wordSpans,
          {
            opacity: 0,
            y: 20,
            filter: "blur(8px)",
          },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.6,
            stagger: 0.08,
            delay: 0.4,
            ease: "power3.out",
          }
        );
      }

      // Tagline line-by-line reveal
      if (taglineRef.current) {
        const lines = taglineRef.current.querySelectorAll(".tagline-line");
        gsap.fromTo(
          lines,
          {
            opacity: 0,
            y: 30,
            clipPath: "inset(0 100% 0 0)",
          },
          {
            opacity: 1,
            y: 0,
            clipPath: "inset(0 0% 0 0)",
            duration: 1,
            stagger: 0.25,
            delay: 1.8,
            ease: "power4.out",
          }
        );
      }

      // Katana line scale
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0, opacity: 0 },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.8,
            delay: 1.6,
            ease: "power2.out",
          }
        );
      }

      // CTA buttons entrance
      if (ctaRef.current) {
        const buttons = ctaRef.current.children;
        gsap.fromTo(
          buttons,
          {
            opacity: 0,
            y: 40,
            scale: 0.9,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            stagger: 0.15,
            delay: 2.4,
            ease: "back.out(1.2)",
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Base background with parallax */}
      <motion.div className="absolute inset-0" style={{ scale: bgScale }}>
        <img src={heroBg} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/50 to-background" />
      </motion.div>

      {/* Moon glow layer */}
      <motion.div
        className="absolute top-[8%] right-[15%] w-32 h-32 md:w-48 md:h-48 rounded-full pointer-events-none"
        style={{ y: moonY }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, delay: 0.3, ease: "easeOut" }}
      >
        <div className="w-full h-full rounded-full bg-gradient-radial from-cyan-200/20 via-teal-glow/10 to-transparent blur-xl animate-breathe" />
        <div className="absolute inset-4 rounded-full bg-gradient-to-br from-slate-200/15 to-transparent blur-sm" />
      </motion.div>

      {/* Drifting cloud/smoke layers */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ y: cloudsY }}>
        {Array.from({ length: SMOKE_COUNT }).map((_, i) => (
          <motion.div
            key={`smoke-${i}`}
            className="absolute rounded-full"
            style={{
              width: 200 + i * 80,
              height: 40 + i * 15,
              top: `${10 + (i % 4) * 18}%`,
              left: `${-20 + (i * 17) % 100}%`,
              background: i % 2 === 0
                ? "radial-gradient(ellipse, hsl(240 15% 20% / 0.15), transparent)"
                : "radial-gradient(ellipse, hsl(190 80% 50% / 0.05), transparent)",
              filter: "blur(20px)",
            }}
            animate={{
              x: [0, 60 + i * 15, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 12 + i * 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 1.5,
            }}
          />
        ))}
      </motion.div>

      {/* Flame wave at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-64 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-full"
          style={{
            background:
              "linear-gradient(to top, hsl(0 78% 52% / 0.15), hsl(20 90% 50% / 0.08), transparent)",
          }}
          animate={{ opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-48"
          style={{
            background:
              "linear-gradient(to top, hsl(35 92% 55% / 0.1), hsl(0 78% 52% / 0.05), transparent)",
          }}
          animate={{ opacity: [0.3, 0.7, 0.3], y: [0, -15, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />
      </div>

      {/* Floating embers */}
      {Array.from({ length: EMBER_COUNT }).map((_, i) => {
        const size = 2 + Math.random() * 5;
        const startX = Math.random() * 100;
        const isFlame = i % 3 !== 0;
        return (
          <motion.div
            key={`ember-${i}`}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: size,
              height: size,
              left: `${startX}%`,
              background: isFlame
                ? `radial-gradient(circle, hsl(20 90% 55%), hsl(35 92% 55% / 0.6))`
                : `radial-gradient(circle, hsl(190 80% 60%), hsl(190 80% 50% / 0.4))`,
              boxShadow: isFlame
                ? `0 0 ${size * 2}px hsl(20 90% 50% / 0.6)`
                : `0 0 ${size * 2}px hsl(190 80% 50% / 0.4)`,
            }}
            initial={{ y: "100vh", opacity: 0 }}
            animate={{
              y: "-10vh",
              opacity: [0, 1, 1, 0],
              x: [0, (Math.random() - 0.5) * 120, (Math.random() - 0.5) * 80],
            }}
            transition={{
              duration: 5 + Math.random() * 6,
              repeat: Infinity,
              delay: Math.random() * 8,
              ease: "easeOut",
            }}
          />
        );
      })}

      {/* Hero content */}
      <motion.div
        className="relative z-10 text-center px-4 max-w-5xl"
        style={{ y: contentY }}
      >
        {/* Flame icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0, rotate: -180 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <Flame className="mx-auto mb-5 text-primary animate-flicker drop-shadow-[0_0_15px_hsl(0_78%_52%/0.6)]" size={52} />
        </motion.div>

        {/* Subtitle with GSAP word split */}
        <p
          ref={subtitleRef}
          className="text-secondary text-sm md:text-base tracking-[0.35em] uppercase mb-5 font-medium"
        >
          全集中 ・ Total Concentration
        </p>

        {/* Title with GSAP character split */}
        <div className="relative overflow-hidden mb-3" style={{ perspective: "600px" }}>
          <h1
            ref={titleRef}
            className="font-display text-5xl md:text-7xl lg:text-9xl font-black text-foreground text-glow-red leading-tight"
          >
            KISAI 2026
          </h1>
          {/* Katana slash overlay */}
          <div
            ref={slashRef}
            className="absolute inset-0 pointer-events-none"
            style={{ transform: "translateX(-110%)" }}
          >
            <div className="w-full h-full bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
          </div>
        </div>

        {/* Katana line divider */}
        <div
          ref={lineRef}
          className="katana-line w-72 md:w-96 mx-auto mb-7"
          style={{ opacity: 0, transformOrigin: "center" }}
        />

        {/* Tagline with line-by-line clip reveal */}
        <div ref={taglineRef} className="text-lg md:text-xl lg:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
          <span className="tagline-line block" style={{ opacity: 0 }}>
            The blade that cuts through darkness —
          </span>
          <span className="tagline-line block" style={{ opacity: 0 }}>
            A college symposium forged in fire.
          </span>
          <span className="tagline-line block text-accent font-semibold mt-2" style={{ opacity: 0 }}>
            March 15–17, 2026
          </span>
        </div>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.a
            href="#register"
            className="group relative inline-flex items-center gap-2 px-9 py-3.5 rounded-md gradient-flame text-accent-foreground font-bold tracking-wider overflow-hidden animate-pulse-glow"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300" />
            <Swords size={18} className="relative z-10" />
            <span className="relative z-10">Register Now</span>
          </motion.a>

          <motion.a
            href="#events"
            className="group relative inline-flex items-center gap-2 px-9 py-3.5 rounded-md border border-secondary/60 text-secondary font-bold tracking-wider overflow-hidden"
            whileHover={{ scale: 1.06, borderColor: "hsl(190 80% 50%)" }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="absolute inset-0 bg-secondary/0 group-hover:bg-secondary/10 transition-colors duration-300" />
            <span className="relative z-10">Explore Events</span>
          </motion.a>
        </div>
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background via-background/80 to-transparent pointer-events-none" />

      {/* Side vignette */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse at center, transparent 50%, hsl(240 15% 5% / 0.6) 100%)"
      }} />
    </section>
  );
};

export default Hero;
