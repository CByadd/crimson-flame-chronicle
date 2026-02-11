import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const schedule = [
  { day: "Day 1 — March 15", title: "Flame Ignition", events: ["Opening Ceremony", "Hackathon Kickoff", "Tech Talks Round 1", "Gaming Arena Opens"] },
  { day: "Day 2 — March 16", title: "Water Surge", events: ["Art Battle", "Quiz Quest Finals", "Workshop Sessions", "Cultural Night"] },
  { day: "Day 3 — March 17", title: "Thunder Strike", events: ["Hackathon Submissions", "Grand Finals", "Prize Ceremony", "Closing Festival"] },
];

const Schedule = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="schedule" className="py-24" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-secondary text-sm tracking-[0.3em] uppercase mb-2">Schedule</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            The <span className="text-secondary text-glow-teal">Battle</span> Timeline
          </h2>
          <div className="katana-line w-48 mx-auto" />
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border" />

          {schedule.map((day, i) => (
            <motion.div
              key={day.day}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 * i, duration: 0.7 }}
              className={`relative mb-12 pl-12 md:pl-0 ${
                i % 2 === 0 ? "md:pr-[55%]" : "md:pl-[55%]"
              }`}
            >
              {/* Dot */}
              <div className="absolute left-2.5 md:left-1/2 md:-translate-x-1/2 top-2 w-4 h-4 rounded-full bg-primary animate-pulse-glow" />

              <div className="bg-card border border-border rounded-lg p-6 glow-border-teal">
                <p className="text-xs text-secondary tracking-widest uppercase mb-1">{day.day}</p>
                <h3 className="font-display text-xl font-bold text-foreground mb-3">{day.title}</h3>
                <ul className="space-y-2">
                  {day.events.map((event) => (
                    <li key={event} className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {event}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Schedule;
