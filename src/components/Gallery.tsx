import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const galleryItems = [
  { title: "Hackathon Frenzy", color: "from-primary/60" },
  { title: "Cultural Night", color: "from-accent/60" },
  { title: "Gaming Arena", color: "from-secondary/60" },
  { title: "Tech Talks", color: "from-primary/60" },
  { title: "Art Battle", color: "from-accent/60" },
  { title: "Workshops", color: "from-secondary/60" },
];

const Gallery = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="gallery" className="py-24" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-accent text-sm tracking-[0.3em] uppercase mb-2">Gallery</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Memories of <span className="text-accent text-glow-flame">Battle</span>
          </h2>
          <div className="katana-line w-48 mx-auto" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
              className="group relative aspect-square bg-card border border-border rounded-lg overflow-hidden cursor-pointer"
            >
              {/* Placeholder pattern */}
              <div className="absolute inset-0 bg-gradient-to-br from-muted to-card" />
              <div className="absolute inset-0 opacity-20">
                {Array.from({ length: 6 }).map((_, j) => (
                  <div
                    key={j}
                    className="absolute w-px bg-border"
                    style={{
                      left: `${(j + 1) * 16}%`,
                      top: 0,
                      bottom: 0,
                      opacity: 0.3,
                    }}
                  />
                ))}
              </div>

              {/* Hover overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-t ${item.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4`}
              >
                <p className="font-display text-sm md:text-base font-bold text-foreground translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {item.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
