import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code, Mic, Gamepad2, Palette, Brain, Music } from "lucide-react";

const events = [
  { icon: Code, title: "Hackathon", desc: "48-hour coding marathon. Build, ship, conquer.", color: "primary" },
  { icon: Mic, title: "Tech Talks", desc: "Industry speakers share cutting-edge insights.", color: "secondary" },
  { icon: Gamepad2, title: "Gaming Arena", desc: "Competitive esports battles and casual play.", color: "accent" },
  { icon: Palette, title: "Art Battle", desc: "Live anime art competition with a twist.", color: "primary" },
  { icon: Brain, title: "Quiz Quest", desc: "Test your knowledge across domains.", color: "secondary" },
  { icon: Music, title: "Cultural Night", desc: "Performances, music, and anime cosplay.", color: "accent" },
];

const colorMap: Record<string, string> = {
  primary: "border-primary/30 hover:border-primary hover:shadow-[0_0_30px_hsl(0_78%_52%/0.3)]",
  secondary: "border-secondary/30 hover:border-secondary hover:shadow-[0_0_30px_hsl(190_65%_38%/0.3)]",
  accent: "border-accent/30 hover:border-accent hover:shadow-[0_0_30px_hsl(35_92%_55%/0.3)]",
};

const iconColorMap: Record<string, string> = {
  primary: "text-primary",
  secondary: "text-secondary",
  accent: "text-accent",
};

const Events = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="events" className="py-24 bg-radial-dark" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-accent text-sm tracking-[0.3em] uppercase mb-2">Events</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Choose Your <span className="text-accent text-glow-flame">Breathing Style</span>
          </h2>
          <div className="katana-line w-48 mx-auto" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event, i) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i, duration: 0.6 }}
              className={`group bg-card border rounded-lg p-8 transition-all duration-500 cursor-pointer hover:scale-[1.03] ${colorMap[event.color]}`}
            >
              <event.icon
                className={`mb-4 ${iconColorMap[event.color]} group-hover:animate-flicker transition-all`}
                size={36}
              />
              <h3 className="font-display text-xl font-bold text-foreground mb-2">{event.title}</h3>
              <p className="text-muted-foreground text-sm">{event.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;
