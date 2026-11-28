import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Starfield from './Starfield';
import { certifications } from '../data/certifications';
import { useReveal } from '../hooks/useReveal';
import './Certifications.css';

const EASE = [0.16, 1, 0.3, 1];

function CertRow({ cert, open, onToggle }) {
  return (
    <div className="cert-row">
      <button
        type="button"
        className="cert-row__head"
        onClick={onToggle}
        aria-expanded={open}
      >
        <span className="cert-row__index">{cert.index}</span>
        <span className="cert-row__title">{cert.title}</span>
        <span className="cert-row__issuer">{cert.issuer}</span>
        <span className="cert-row__year">{cert.year}</span>
        <span
          className="cert-row__plus"
          style={{ transform: open ? 'rotate(45deg)' : 'none' }}
          aria-hidden="true"
        >
          +
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            style={{ overflow: 'hidden' }}
          >
            <div className="cert-row__panel">
              <div className="cert-row__preview">
                {cert.image ? (
                  <img
                    src={cert.image}
                    alt={`${cert.title} certificate`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  'Certificate preview'
                )}
              </div>

              <div>
                {cert.verifyLink && (
                  <a
                    className="cert-row__verify"
                    href={cert.verifyLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Verify credential →
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Certifications() {
  const [headRef, headInView] = useReveal(0.4);
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="certifications" id="certifications">
      {/* mild background stars */}
      <div className="certifications__sky" aria-hidden="true">
        <Starfield stars={42} streaks={1} />
      </div>

      <div className="certifications__inner">
        <motion.div
          ref={headRef}
          className="certifications__head"
          initial={{ opacity: 0, y: 20 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <span className="eyebrow" style={{ color: 'var(--moss-bright)' }}>
            Certifications
          </span>
          <h2 className="certifications__title">Credentials I've earned along the way.</h2>
        </motion.div>

        <div>
          {certifications.map((cert, i) => (
            <CertRow
              key={cert.index}
              cert={cert}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}