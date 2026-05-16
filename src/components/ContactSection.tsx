import { motion } from "framer-motion";
import { Phone, Mail, Globe } from "lucide-react";

const InstagramIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const ContactSection = () => (
  <section id="contact" className="section-padding bg-card">
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-gold text-sm uppercase tracking-[0.3em] font-semibold mb-3">Get In Touch</p>
        <h2 className="text-4xl md:text-5xl font-display font-bold">Contact Us</h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-display font-semibold mb-2">Lachlan Beesley</h3>
          <p className="text-gold text-sm uppercase tracking-wider mb-8">Operations Manager</p>

          <div className="space-y-6">
            <a href="tel:0418227206" className="flex items-center gap-5 text-foreground hover:text-gold transition-colors group">
              <div className="w-14 h-14 rounded-full border-2 border-gold flex items-center justify-center group-hover:bg-gold/10 transition-colors">
                <Phone size={22} />
              </div>
              <span className="text-xl font-semibold tracking-wide">0418 227 206</span>
            </a>
            <a href="mailto:lachlan.beesley@gmail.com" className="flex items-center gap-5 text-foreground hover:text-gold transition-colors group">
              <div className="w-14 h-14 rounded-full border-2 border-gold flex items-center justify-center group-hover:bg-gold/10 transition-colors">
                <Mail size={22} />
              </div>
              <span className="text-xl font-semibold tracking-wide">lachlan.beesley@gmail.com</span>
            </a>
            <div className="flex items-center gap-5 text-foreground">
              <div className="w-14 h-14 rounded-full border-2 border-gold flex items-center justify-center">
                <Globe size={22} />
              </div>
              <span className="text-xl font-semibold tracking-wide">ABN 29508957698</span>
            </div>
          </div>
        </motion.div>

        {/* Instagram */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center items-center lg:items-start"
        >
          <a
            href="https://www.instagram.com/shellbee_training"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center lg:items-start gap-4"
          >
            <div className="w-20 h-20 rounded-full border-2 border-gold flex items-center justify-center group-hover:bg-gold/10 transition-colors">
              <InstagramIcon size={40} />
            </div>
            <span className="text-4xl md:text-5xl font-display font-bold text-gold-gradient group-hover:opacity-90 transition-opacity">
              @shellbee_training
            </span>
          </a>
        </motion.div>
      </div>
    </div>
  </section>
);

export default ContactSection;
