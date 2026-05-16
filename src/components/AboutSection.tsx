import { motion } from "framer-motion";
import BeeIcon from "./BeeIcon";

const AboutSection = () =>
<section id="about" className="section-padding bg-card">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}>
        
          <p className="text-gold text-sm uppercase tracking-[0.3em] font-semibold mb-3">Who We Are</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">About Us</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Shellbee Training is a trusted provider of training solutions across New South Whales. Led by Operations Manager Lachlan Beesley, our team brings years of hands on industry experience to deliver training that's practical, compliant, and tailored to your needs.
          

        </p>
          <p className="text-muted-foreground leading-relaxed mb-6">
            We believe that proper training saves lives. Our programs are designed to empower workers with the knowledge and confidence to perform their roles safely, whether working at heights, in confined spaces, operating elevated work platforms, and any high risk work.     
          

        </p>
          <div className="flex flex-wrap gap-6 text-sm">
            <div>
              <span className="text-3xl font-display font-bold text-gold">500+</span>
              <p className="text-muted-foreground mt-1">Workers Trained</p>
            </div>
            <div>
              <span className="text-3xl font-display font-bold text-gold">50+</span>
              <p className="text-muted-foreground mt-1">Projects Completed</p>
            </div>
            <div>
              <span className="text-3xl font-display font-bold text-gold">100%</span>
              <p className="text-muted-foreground mt-1">Safety Record</p>
            </div>
          </div>
        </motion.div>

        <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex items-center justify-center">
        
          <div className="relative">
            <div className="w-64 h-64 rounded-full border-2 border-gold/20 flex items-center justify-center">
              <div className="w-48 h-48 rounded-full border-2 border-gold/40 flex items-center justify-center">
                <BeeIcon className="w-24 h-24 text-gold" />
              </div>
            </div>
            <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full gold-gradient opacity-10 blur-xl" />
            <div className="absolute -bottom-6 -left-6 w-28 h-28 rounded-full gold-gradient opacity-10 blur-xl" />
          </div>
        </motion.div>
      </div>
    </div>
  </section>;


export default AboutSection;