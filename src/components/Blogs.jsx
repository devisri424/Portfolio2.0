import { motion } from 'framer-motion';
import { blogs } from '../data/blogs';
import { useReveal } from '../hooks/useReveal';
import './Blogs.css';

const EASE = [0.16, 1, 0.3, 1];

export default function Blogs() {
  const [headRef, headInView] = useReveal(0.4);

  return (
    <section className="blogs" id="blog">
      <div className="blogs__inner">
        <motion.div
          ref={headRef}
          className="blogs__head"
          initial={{ opacity: 0, y: 20 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <span className="eyebrow">Blogs</span>
          <h2 className="blogs__title">Notes on what I'm building and learning.</h2>
        </motion.div>

        <div className="blogs__grid">
          {blogs.map((post, i) => (
            <BlogCard post={post} i={i} key={post.title} />
          ))}
        </div>
      </div>
    </section>
  );
}

function BlogCard({ post, i }) {
  const [ref, inView] = useReveal(0.2);
  const Tag = post.link ? 'a' : 'div';

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 26 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: EASE, delay: i * 0.08 }}
    >
      <Tag
        className="blog-card"
        href={post.link || undefined}
        target={post.link ? '_blank' : undefined}
        rel={post.link ? 'noopener noreferrer' : undefined}
      >
        <div className="blog-card__meta">
          <span>{post.category}</span>
          <span>{post.date}</span>
        </div>
        <h3 className="blog-card__title">{post.title}</h3>
        <p className="blog-card__desc">{post.description}</p>
        <span className="blog-card__cta">
          Read more <span className="blog-card__cta-arrow">→</span>
        </span>
      </Tag>
    </motion.div>
  );
}
