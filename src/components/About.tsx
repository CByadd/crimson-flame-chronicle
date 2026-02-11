import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Flame, Target, Users } from "lucide-react";

const About = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { icon: Users, value: "5000+", label: "Participants" },
    { icon: Target, value: "30+", label: "Events" },
    { icon: Flame, value: "3", label: "Days" },
  ];

  return (
    <section id="about" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-secondary text-sm tracking-[0.3em] uppercase mb-2">About</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            The <span className="text-primary text-glow-red">Breathing</span> of Innovation
          </h2>
          <div className="katana-line w-48 mx-auto mb-8" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              KISAI 2026 is a grand technical and cultural symposium that fuses the spirit of
              innovation with the fierce energy of anime. Like the Demon Slayer Corps, we gather
              the brightest minds to face challenges head-on.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Three days of intense competitions, workshops, cultural performances, and
              unforgettable experiences await. Sharpen your blade and prepare for an
              adventure that will ignite your passion.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-3 gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 + i * 0.15 }}
                className="bg-card border border-border rounded-lg p-6 text-center glow-border-red hover:scale-105 transition-transform duration-300"
              >
                <stat.icon className="mx-auto mb-3 text-primary" size={28} />
                <p className="font-display text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
