import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Swords } from "lucide-react";

const Registration = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="register" className="py-24 bg-radial-dark" ref={ref}>
      <div className="container mx-auto px-4 max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-2">Register</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Join The <span className="text-primary text-glow-red">Corps</span>
          </h2>
          <div className="katana-line w-48 mx-auto" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          {submitted ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-12"
            >
              <Swords className="mx-auto mb-4 text-primary" size={48} />
              <h3 className="font-display text-2xl text-foreground mb-2">Welcome, Slayer!</h3>
              <p className="text-muted-foreground">Your registration has been received. Prepare for battle.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { name: "name", label: "Full Name", type: "text", placeholder: "Tanjiro Kamado" },
                { name: "email", label: "Email", type: "email", placeholder: "slayer@kisai.com" },
                { name: "college", label: "College", type: "text", placeholder: "Your institution" },
                { name: "phone", label: "Phone", type: "tel", placeholder: "+91 XXXXX XXXXX" },
              ].map((field) => (
                <div key={field.name}>
                  <label className="block text-sm text-muted-foreground mb-1">{field.label}</label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    required
                    className="w-full bg-card border border-border rounded-md px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
                  />
                </div>
              ))}
              <button
                type="submit"
                className="w-full gradient-flame text-accent-foreground font-bold py-3 rounded-md tracking-wider hover:scale-[1.02] transition-transform duration-300 animate-pulse-glow flex items-center justify-center gap-2"
              >
                <Swords size={18} />
                Begin Your Journey
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Registration;
