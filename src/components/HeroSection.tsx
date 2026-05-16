import { motion } from "framer-motion";
import BeeIcon from "./BeeIcon";

const HeroSection = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center section-padding pt-32 overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-gold blur-[120px]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-gold blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8"
        >
          <BeeIcon className="w-20 h-20 text-gold mx-auto" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-6"
        >
          SHELLBEE{" "}
          <span className="text-gold-gradient">TRAINING</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-muted-foreground font-light tracking-wide mb-4"
        >
          For All Your Access Training Needs
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-base text-muted-foreground max-w-2xl mx-auto mb-10"
        >
          Professional access training solutions delivering safety, compliance, and confidence for your team across all industries.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={() => scrollTo("services")}
            className="gold-gradient px-8 py-3 rounded-md font-semibold text-sm uppercase tracking-wider text-charcoal-dark hover:opacity-90 transition-opacity"
          >
            Our Services
          </button>
          <button
            onClick={() => scrollTo("contact")}
            className="px-8 py-3 rounded-md font-semibold text-sm uppercase tracking-wider border border-gold text-gold hover:bg-gold/10 transition-colors"
          >
            Get in Touch
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
