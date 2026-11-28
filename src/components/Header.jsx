// import { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import './Header.css';

// const SECTIONS = [
//   { id: 'about', label: 'About', index: '01' },
//   { id: 'skills', label: 'Skills', index: '02' },
//   { id: 'projects', label: 'Projects', index: '03' },
//   { id: 'blog', label: 'Blog', index: '04' },
//   { id: 'certifications', label: 'Certifications', index: '05' },
//   { id: 'achievements', label: 'Achievements', index: '06' },
//   { id: 'contact', label: 'Contact', index: '07' },
// ];

// export default function Header({ activeSection, name }) {
//   const [open, setOpen] = useState(false);

//   const scrollTo = (id) => {
//     setOpen(false);
//     document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
//   };

//   const initials = name?.[0] === '[' ? 'YN' : name?.split(' ').map((w) => w[0]).join('').slice(0, 2);

//   return (
//     <>
//       <nav className="nav" aria-label="Primary">
//         <a
//           className="nav__mark"
//           href="#top"
//           onClick={(e) => {
//             e.preventDefault();
//             scrollTo('top');
//           }}
//         >
//           {initials}
//         </a>

//         <ul className="nav__list">
//           {SECTIONS.map((s) => (
//             <li key={s.id}>
//               <button
//                 type="button"
//                 className={`nav__item ${activeSection === s.id ? 'nav__item--active' : ''}`}
//                 onClick={() => scrollTo(s.id)}
//               >
//                 <span className="nav__item-index">{s.index}</span>
//                 {s.label}
//               </button>
//             </li>
//           ))}
//         </ul>

//         <button
//           type="button"
//           className={`nav__toggle ${open ? 'nav__toggle--open' : ''}`}
//           aria-label={open ? 'Close menu' : 'Open menu'}
//           aria-expanded={open}
//           onClick={() => setOpen((v) => !v)}
//         >
//           <span />
//           <span />
//           <span />
//         </button>
//       </nav>

//       <AnimatePresence>
//         {open && (
//           <motion.div
//             className="nav-mobile"
//             initial={{ clipPath: 'inset(0 0 100% 0)' }}
//             animate={{ clipPath: 'inset(0 0 0% 0)' }}
//             exit={{ clipPath: 'inset(0 0 100% 0)' }}
//             transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
//           >
//             <ul className="nav-mobile__list">
//               {SECTIONS.map((s) => (
//                 <li key={s.id}>
//                   <button type="button" className="nav-mobile__item" onClick={() => scrollTo(s.id)}>
//                     <span className="nav-mobile__item-index">{s.index}</span>
//                     {s.label}
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }

// import { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import './Header.css';

// const SECTIONS = [
//   { id: 'about', label: 'About', index: '01' },
//   { id: 'skills', label: 'Skills', index: '02' },
//   { id: 'projects', label: 'Projects', index: '03' },
//   { id: 'blog', label: 'Blog', index: '04' },
//   { id: 'certifications', label: 'Certifications', index: '05' },
//   { id: 'achievements', label: 'Achievements', index: '06' },
//   { id: 'contact', label: 'Contact', index: '07' },
// ];

// export default function Header({
//   activeSection,
//   name,
//   onNavigate,
// }) {
//   const [open, setOpen] = useState(false);

//   const scrollTo = (id) => {
//     setOpen(false);
//     onNavigate?.(id);
//   };

//   const initials =
//     name?.[0] === '['
//       ? 'YN'
//       : name?.split(' ').map((w) => w[0]).join('').slice(0, 2);

//   return (
//     <>
//       <nav className="nav" aria-label="Primary">
//         <a
//           className="nav__mark"
//           href="#top"
//           onClick={(e) => {
//             e.preventDefault();
//             scrollTo('top');
//           }}
//         >
//           {initials}
//         </a>

//         <ul className="nav__list">
//           {SECTIONS.map((s) => (
//             <li key={s.id}>
//               <button
//                 type="button"
//                 className={`nav__item ${
//                   activeSection === s.id ? 'nav__item--active' : ''
//                 }`}
//                 onClick={() => scrollTo(s.id)}
//               >
//                 <span className="nav__item-index">
//                   {s.index}
//                 </span>
//                 {s.label}
//               </button>
//             </li>
//           ))}
//         </ul>

//         <button
//           type="button"
//           className={`nav__toggle ${
//             open ? 'nav__toggle--open' : ''
//           }`}
//           aria-label={open ? 'Close menu' : 'Open menu'}
//           aria-expanded={open}
//           onClick={() => setOpen((v) => !v)}
//         >
//           <span />
//           <span />
//           <span />
//         </button>
//       </nav>

//       <AnimatePresence>
//         {open && (
//           <motion.div
//             className="nav-mobile"
//             initial={{ clipPath: 'inset(0 0 100% 0)' }}
//             animate={{ clipPath: 'inset(0 0 0% 0)' }}
//             exit={{ clipPath: 'inset(0 0 100% 0)' }}
//             transition={{
//               duration: 0.6,
//               ease: [0.65, 0, 0.35, 1],
//             }}
//           >
//             <ul className="nav-mobile__list">
//               {SECTIONS.map((s) => (
//                 <li key={s.id}>
//                   <button
//                     type="button"
//                     className="nav-mobile__item"
//                     onClick={() => scrollTo(s.id)}
//                   >
//                     <span className="nav-mobile__item-index">
//                       {s.index}
//                     </span>
//                     {s.label}
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }
// import { useEffect, useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import './Header.css';

// const SECTIONS = [
//   { id: 'about', label: 'About', index: '01' },
//   { id: 'skills', label: 'Skills', index: '02' },
//   { id: 'projects', label: 'Projects', index: '03' },
//   { id: 'blog', label: 'Blog', index: '04' },
//   { id: 'certifications', label: 'Certifications', index: '05' },
//   { id: 'achievements', label: 'Achievements', index: '06' },
//   { id: 'contact', label: 'Contact', index: '07' },
// ];

// export default function Header({ activeSection, name, onNavigate, onHero = false }) {
//   const [open, setOpen] = useState(false);

//   const go = (id) => {
//     setOpen(false);
//     onNavigate?.(id);
//   };

//   // Close the menu if the user returns to the hero page
//   useEffect(() => {
//     if (onHero) setOpen(false);
//   }, [onHero]);

//   // Escape closes the menu + lock page scroll while it is open
//   useEffect(() => {
//     if (!open) return;
//     const onKey = (e) => e.key === 'Escape' && setOpen(false);
//     const prevOverflow = document.body.style.overflow;
//     document.body.style.overflow = 'hidden';
//     window.addEventListener('keydown', onKey);
//     return () => {
//       window.removeEventListener('keydown', onKey);
//       document.body.style.overflow = prevOverflow;
//     };
//   }, [open]);

//   const initials =
//     name?.[0] === '['
//       ? 'YN'
//       : name?.split(' ').map((w) => w[0]).join('').slice(0, 2);

//   return (
//     <>
//       <nav className={`nav ${onHero ? 'nav--hero' : 'nav--sections'}`} aria-label="Primary">
//         <a
//           className="nav__mark"
//           href="#top"
//           onClick={(e) => {
//             e.preventDefault();
//             go('top');
//           }}
//         >
//           {initials}
//         </a>

//         {/* Horizontal links: hero page only */}
//         {onHero && (
//           <ul className="nav__list">
//             {SECTIONS.map((s) => (
//               <li key={s.id}>
//                 <button
//                   type="button"
//                   className={`nav__item ${activeSection === s.id ? 'nav__item--active' : ''}`}
//                   onClick={() => go(s.id)}
//                 >
//                   <span className="nav__item-index">{s.index}</span>
//                   {s.label}
//                 </button>
//               </li>
//             ))}
//           </ul>
//         )}

//         {/* Hamburger: every section after the hero (and small screens on the hero) */}
//         <button
//           type="button"
//           className={`nav__toggle ${open ? 'nav__toggle--open' : ''}`}
//           aria-label={open ? 'Close menu' : 'Open menu'}
//           aria-expanded={open}
//           aria-controls="site-menu"
//           onClick={() => setOpen((v) => !v)}
//         >
//           <span />
//           <span />
//           <span />
//         </button>
//       </nav>

//       <AnimatePresence>
//         {open && (
//           <motion.div
//             id="site-menu"
//             className="nav-menu"
//             role="dialog"
//             aria-label="Site menu"
//             initial={{ clipPath: 'inset(0 0 100% 0)' }}
//             animate={{ clipPath: 'inset(0 0 0% 0)' }}
//             exit={{ clipPath: 'inset(0 0 100% 0)' }}
//             transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
//             onClick={() => setOpen(false)} /* click outside the list closes */
//           >
//             <ul className="nav-menu__list" onClick={(e) => e.stopPropagation()}>
//               {SECTIONS.map((s, i) => (
//                 <motion.li
//                   key={s.id}
//                   initial={{ opacity: 0, y: 14 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0 }}
//                   transition={{ duration: 0.5, delay: 0.15 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
//                 >
//                   <button
//                     type="button"
//                     className={`nav-menu__item ${activeSection === s.id ? 'nav-menu__item--active' : ''}`}
//                     onClick={() => go(s.id)}
//                   >
//                     <span className="nav-menu__item-index">{s.index}</span>
//                     {s.label}
//                   </button>
//                 </motion.li>
//               ))}
//             </ul>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Header.css';

const SECTIONS = [
  { id: 'about', label: 'About', index: '01' },
  { id: 'skills', label: 'Skills', index: '02' },
  { id: 'projects', label: 'Projects', index: '03' },
  { id: 'blog', label: 'Blog', index: '04' },
  { id: 'certifications', label: 'Certifications', index: '05' },
  { id: 'achievements', label: 'Achievements', index: '06' },
  { id: 'contact', label: 'Contact', index: '07' },
];

export default function Header({
  activeSection,
  name,
  onNavigate,
  onHero = false,
}) {
  const [open, setOpen] = useState(false);

  const go = (id) => {
    setOpen(false);
    onNavigate?.(id);
  };

  // Close the menu when returning to the hero
  useEffect(() => {
    if (onHero) {
      setOpen(false);
    }
  }, [onHero]);

  // Lock scrolling while the menu is open
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const initials =
    name?.[0] === '['
      ? 'YN'
      : name?.split(' ').map((word) => word[0]).join('').slice(0, 2);

  return (
    <>
      <nav
        className={`nav ${onHero ? 'nav--hero' : 'nav--sections'}`}
        aria-label="Primary navigation"
      >
        {/* Existing DS logo - keep unchanged */}
        <a
          className="nav__mark"
          href="#top"
          onClick={(event) => {
            event.preventDefault();
            go('top');
          }}
        >
          {initials}
        </a>

        {/* Horizontal navigation: hero only */}
        <ul className="nav__list">
          {SECTIONS.map((section) => (
            <li key={section.id}>
              <button
                type="button"
                className={`nav__item ${
                  activeSection === section.id
                    ? 'nav__item--active'
                    : ''
                }`}
                onClick={() => go(section.id)}
              >
                <span className="nav__item-index">
                  {section.index}
                </span>

                {section.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Hamburger: after hero, and on mobile hero */}
        <button
          type="button"
          className={`nav__toggle ${
            open ? 'nav__toggle--open' : ''
          }`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((previous) => !previous)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {/* Side navigation drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="nav-menu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpen(false)}
          >
            <motion.aside
              id="site-menu"
              className="nav-menu"
              role="dialog"
              aria-label="Site navigation"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{
                duration: 0.45,
                ease: [0.16, 1, 0.3, 1],
              }}
              onClick={(event) => event.stopPropagation()}
            >
              {/* Close button */}
              <button
                type="button"
                className="nav-menu__close"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
              >
                <span />
                <span />
              </button>

              <ul className="nav-menu__list">
                {SECTIONS.map((section, index) => (
                  <motion.li
                    key={section.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: 0.12 + index * 0.04,
                    }}
                  >
                    <button
                      type="button"
                      className={`nav-menu__item ${
                        activeSection === section.id
                          ? 'nav-menu__item--active'
                          : ''
                      }`}
                      onClick={() => go(section.id)}
                    >
                      {section.label}
                    </button>
                  </motion.li>
                ))}
              </ul>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
