import { motion } from "framer-motion";
import { Flame, Swords } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-background/60" />
      </div>

      {/* Floating ember particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-flame-orange"
          initial={{
            x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1200),
            y: typeof window !== "undefined" ? window.innerHeight + 20 : 800,
            opacity: 0,
          }}
          animate={{
            y: -20,
            opacity: [0, 1, 0],
            x: `+=${Math.random() * 100 - 50}`,
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeOut",
          }}
          style={{ width: 2 + Math.random() * 4, height: 2 + Math.random() * 4 }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <Flame className="mx-auto mb-4 text-primary animate-flicker" size={48} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-secondary text-sm md:text-base tracking-[0.3em] uppercase mb-4"
        >
          全集中 ・ Total Concentration
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-black text-foreground text-glow-red mb-6 leading-tight"
        >
          KISAI <span className="text-primary">2026</span>
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="katana-line w-64 mx-auto mb-6"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
        >
          The blade that cuts through darkness — A college symposium forged in fire.
          <br />
          <span className="text-accent">March 15–17, 2026</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#register"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-md gradient-flame text-accent-foreground font-bold tracking-wider hover:scale-105 transition-transform duration-300 animate-pulse-glow"
          >
            <Swords size={18} />
            Register Now
          </a>
          <a
            href="#events"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-md border border-secondary text-secondary font-bold tracking-wider hover:bg-secondary/10 hover:scale-105 transition-all duration-300"
          >
            Explore Events
          </a>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
