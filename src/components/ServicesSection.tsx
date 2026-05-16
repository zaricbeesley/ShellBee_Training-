import { motion } from "framer-motion";
import { Construction, ChevronsUp, AlignHorizontalSpaceAround, Forklift, Calculator, HardHat } from "lucide-react";

const services = [
  { icon: ChevronsUp, title: "EWP Yellow Card", desc: "An EWP Yellow Card involves completing accredited training that teaches a worker how to safely operate different types of Elevating Work Platforms, such as scissor lifts, vertical lifts and boom lifts under 11 metres." },
  { icon: Construction, title: "C6 HWRL (Moblie slewing crane up to 60 tonnes)", desc: "It covers essential skills such as load assessment, interpreting lift plans, calculating lifting capacities, conducting pre‑operational checks, managing crane stability, using communication signals, and responding to emergency situations. " },
  { icon: HardHat, title: "EWP 11m + HRWL", desc: "The training covers hazard identification, risk assessment, and safe work practices when working at height, along with pre‑start inspections, correct setup and stabilisation, safe manoeuvring, emergency descent procedures, and shutdown processes. It also includes understanding load limits, fall‑arrest requirements, and compliance with Australian WHS legislation." },
  { icon: AlignHorizontalSpaceAround, title: "Working Safely at Heights/ Confined Spaces", desc: "It covers essential skills such as hazard identification, use of fall‑prevention and fall‑arrest systems, safe access and egress, ventilation requirements, emergency and rescue procedures, and compliance with WHS legislation. " },
  { icon: Forklift, title: "Forklift HRWL", desc: "It covers essential skills such as conducting pre operational checks, understanding load stability, lifting and moving loads safely, navigating tight spaces, stacking and unstacking, and shutting down equipment correctly." },
  { icon: Calculator, title: "Dogging HRWL", desc: "It covers essential skills such as selecting and inspecting lifting equipment, calculating load weights, determining the safest slinging methods, interpreting lift plans, and using clear communication both verbal and hand signals to guide crane operators. " },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
};

const ServicesSection = () => (
  <section id="services" className="section-padding bg-card">
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-gold text-sm uppercase tracking-[0.3em] font-semibold mb-3">What We Offer</p>
        <h2 className="text-4xl md:text-5xl font-display font-bold">Our Services</h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="bg-background border border-border rounded-lg p-8 hover:border-gold/40 transition-colors group"
          >
            <s.icon className="w-10 h-10 text-gold mb-5 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-display font-semibold mb-3">{s.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
