import { motion } from "framer-motion";

const projects = [
  { title: "", category: "High Risk Work License ", desc: "" },
  { title: "", category: "School Groups ", desc: "" },
  { title: "", category: "On Site Training ", desc: "" },
  { title: "", category: "VOC's Across All Fields ", desc: "" },
];

const WorkSection = () => (
  <section id="work" className="section-padding">
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-gold text-sm uppercase tracking-[0.3em] font-semibold mb-3">Our Portfolio</p>
        <h2 className="text-4xl md:text-5xl font-display font-bold">Recent Work</h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className="relative bg-card border border-border rounded-lg p-8 hover:border-gold/40 transition-all group overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-1 h-full gold-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="text-xs uppercase tracking-[0.2em] text-gold font-semibold">{p.category}</span>
            <h3 className="text-2xl font-display font-semibold mt-2 mb-3">{p.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default WorkSection;
