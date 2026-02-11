import { motion, useScroll, useTransform } from "framer-motion";
import { Flame, Swords } from "lucide-react";
import { useRef } from "react";
import heroBg from "@/assets/hero-bg.jpg";

const EMBER_COUNT = 25;
const SMOKE_COUNT = 8;

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const moonY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const cloudsY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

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
        {/* Secondary flame wave */}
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
        {/* Flame icon with ignite */}
        <motion.div
          initial={{ opacity: 0, scale: 0, rotate: -180 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <Flame className="mx-auto mb-5 text-primary animate-flicker drop-shadow-[0_0_15px_hsl(0_78%_52%/0.6)]" size={52} />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.5, duration: 0.9 }}
          className="text-secondary text-sm md:text-base tracking-[0.35em] uppercase mb-5 font-medium"
        >
          全集中 ・ Total Concentration
        </motion.p>

        {/* Title with katana-slash reveal */}
        <div className="relative overflow-hidden mb-3">
          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl md:text-7xl lg:text-9xl font-black text-foreground text-glow-red leading-tight"
          >
            KISAI <span className="text-primary">2026</span>
          </motion.h1>
          {/* Katana slash overlay */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            initial={{ x: "-110%" }}
            animate={{ x: "110%" }}
            transition={{ delay: 1.2, duration: 0.6, ease: "easeInOut" }}
          >
            <div className="w-full h-full bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
          </motion.div>
        </div>

        {/* Katana line divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8, ease: "easeOut" }}
          className="katana-line w-72 md:w-96 mx-auto mb-7"
        />

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="text-lg md:text-xl lg:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          The blade that cuts through darkness — A college symposium forged in fire.
          <br />
          <motion.span
            className="text-accent font-semibold inline-block"
            animate={{ textShadow: ["0 0 8px hsl(35 92% 55% / 0.4)", "0 0 20px hsl(35 92% 55% / 0.7)", "0 0 8px hsl(35 92% 55% / 0.4)"] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            March 15–17, 2026
          </motion.span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.9, duration: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          {/* Register button */}
          <motion.a
            href="#register"
            className="group relative inline-flex items-center gap-2 px-9 py-3.5 rounded-md gradient-flame text-accent-foreground font-bold tracking-wider overflow-hidden animate-pulse-glow"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300" />
            <motion.span
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: "radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), hsl(35 92% 55% / 0.3), transparent 60%)",
              }}
            />
            <Swords size={18} className="relative z-10" />
            <span className="relative z-10">Register Now</span>
          </motion.a>

          {/* Explore button */}
          <motion.a
            href="#events"
            className="group relative inline-flex items-center gap-2 px-9 py-3.5 rounded-md border border-secondary/60 text-secondary font-bold tracking-wider overflow-hidden"
            whileHover={{ scale: 1.06, borderColor: "hsl(190 80% 50%)" }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="absolute inset-0 bg-secondary/0 group-hover:bg-secondary/10 transition-colors duration-300" />
            <span className="relative z-10">Explore Events</span>
          </motion.a>
        </motion.div>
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
