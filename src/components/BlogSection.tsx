import { motion } from "framer-motion";

const posts = [
  { title: "5 Essential Safety Tips for Working at Heights", date: "2023", excerpt: "Discover the key safety practices every worker should know before stepping onto elevated platforms." },
  { title: "Understanding EWP Licensing in Australia", date: "2024", excerpt: "A complete guide to the licensing requirements for operating elevated work platforms across Australian states." },
  { title: "Why Confined Space Training Matters", date: "2025", excerpt: "Learn why confined space entry remains one of the highest-risk workplace activities and how training can help." },
];

const BlogSection = () => (
  <section id="blog" className="section-padding">
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-gold text-sm uppercase tracking-[0.3em] font-semibold mb-3">Insights</p>
        <h2 className="text-4xl md:text-5xl font-display font-bold">Latest Blog</h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {posts.map((post, i) => (
          <motion.article
            key={post.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className="bg-card border border-border rounded-lg overflow-hidden group cursor-pointer hover:border-gold/40 transition-colors"
          >
            <div className="h-2 gold-gradient" />
            <div className="p-8">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">{post.date}</span>
              <h3 className="text-lg font-display font-semibold mt-2 mb-3 group-hover:text-gold transition-colors">
                {post.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{post.excerpt}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default BlogSection;
