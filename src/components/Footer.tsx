import BeeIcon from "./BeeIcon";

const Footer = () => (
  <footer className="bg-charcoal-dark border-t border-border py-12 px-6">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="flex items-center gap-3">
        <BeeIcon className="w-6 h-6 text-gold" />
        <span className="font-display text-sm tracking-wide text-foreground">
          SHELLBEE TRAINING
        </span>
      </div>
      <p className="text-xs text-muted-foreground">
        © {new Date().getFullYear()} Shellbee Training. ABN 29508957698. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
