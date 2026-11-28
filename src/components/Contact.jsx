// import { motion } from 'framer-motion';
// import { social } from '../data/profile';
// import { useReveal } from '../hooks/useReveal';
// import './Contact.css';

// const EASE = [0.16, 1, 0.3, 1];

// export default function Contact() {
//   const [ref, inView] = useReveal(0.3);

//   return (
//     <section className="contact" id="contact" ref={ref}>
//       <svg className="contact__lines" viewBox="0 0 1200 700" preserveAspectRatio="none" aria-hidden="true">
//         <line x1="0" y1="350" x2="1200" y2="350" stroke="var(--line-on-dark-soft)" strokeWidth="1" />
//         <line x1="600" y1="0" x2="600" y2="700" stroke="var(--line-on-dark-soft)" strokeWidth="1" />
//         <motion.circle
//           cx="600" cy="350" r="260"
//           fill="none" stroke="var(--line-on-dark-soft)" strokeWidth="1"
//           animate={{ rotate: 360 }}
//           transition={{ duration: 70, repeat: Infinity, ease: 'linear' }}
//           style={{ transformOrigin: '600px 350px' }}
//         />
//       </svg>

//       <motion.div
//         className="contact__inner"
//         initial={{ opacity: 0, y: 30 }}
//         animate={inView ? { opacity: 1, y: 0 } : {}}
//         transition={{ duration: 1, ease: EASE }}
//       >
//         <span className="eyebrow contact__eyebrow">Get in touch</span>
//         <h2 className="contact__title">Let's work together.</h2>

//         <div className="contact__card">
//           <span className="contact__card-label">Let's connect</span>
//           <span className="contact__email">{social.email}</span>
//           <a className="contact__cta" href={`mailto:${social.email}`}>
//             Email Me
//           </a>
//         </div>

//         <div className="contact__links">
//           <a href={social.linkedin} target="_blank" rel="noopener noreferrer">
//             LinkedIn
//           </a>
//           <a href={social.github} target="_blank" rel="noopener noreferrer">
//             GitHub
//           </a>
//           <a href={`mailto:${social.email}`}>Email</a>
//           <a href={social.resume} target="_blank" rel="noopener noreferrer">
//             Resume
//           </a>
//           {social.excel && (
//             <a href={social.excel} target="_blank" rel="noopener noreferrer">
//               Excel
//             </a>
//           )}
//         </div>
//       </motion.div>
//     </section>
//   );
// }
// import { useState } from 'react';
// import { motion } from 'framer-motion';
// import { social } from '../data/profile';
// import { useReveal } from '../hooks/useReveal';
// import './Contact.css';

// const EASE = [0.16, 1, 0.3, 1];

// export default function Contact() {
//   const [ref, inView] = useReveal(0.3);
//   const [form, setForm] = useState({ name: '', email: '', message: '' });

//   const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

//   // Placeholder submit: opens the visitor's mail client with the form filled in.
//   // Swap this for Formspree / EmailJS / Web3Forms / your own endpoint when ready.
//   const onSubmit = (e) => {
//     e.preventDefault();
//     const subject = encodeURIComponent(`Portfolio query from ${form.name}`);
//     const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
//     window.location.href = `mailto:${social.email}?subject=${subject}&body=${body}`;
//   };

//   return (
//     <section className="contact" id="contact" ref={ref}>
//       {/* Top: empty game area (existing background lines kept; delete the <svg> if the game should own this space) */}
//       <div className="contact__game" id="contact-game">
//         <svg className="contact__lines" viewBox="0 0 1200 700" preserveAspectRatio="none" aria-hidden="true">
//           <line x1="0" y1="350" x2="1200" y2="350" stroke="var(--line-on-dark-soft)" strokeWidth="1" />
//           <line x1="600" y1="0" x2="600" y2="700" stroke="var(--line-on-dark-soft)" strokeWidth="1" />
//           <motion.circle
//             cx="600" cy="350" r="260"
//             fill="none" stroke="var(--line-on-dark-soft)" strokeWidth="1"
//             animate={{ rotate: 360 }}
//             transition={{ duration: 70, repeat: Infinity, ease: 'linear' }}
//             style={{ transformOrigin: '600px 350px' }}
//           />
//         </svg>
//       </div>

//       {/* Bottom: contact form */}
//       <motion.div
//         className="contact__form-wrap"
//         initial={{ opacity: 0, y: 30 }}
//         animate={inView ? { opacity: 1, y: 0 } : {}}
//         transition={{ duration: 1, ease: EASE }}
//       >
//         <form className="contact__form" onSubmit={onSubmit}>
//           <div className="contact__col contact__col--left">
//             <span className="eyebrow contact__eyebrow">Contact</span>
//             <h2 className="contact__heading">Let's Connect</h2>

//             <input
//               className="contact__field"
//               type="text"
//               name="name"
//               placeholder="Full Name"
//               autoComplete="name"
//               value={form.name}
//               onChange={onChange}
//               required
//             />
//             <input
//               className="contact__field"
//               type="email"
//               name="email"
//               placeholder="Email Address"
//               autoComplete="email"
//               value={form.email}
//               onChange={onChange}
//               required
//             />
//           </div>

//           <div className="contact__col contact__col--right">
//             <p className="contact__intro">
//               If you are interested in working together or have a project idea, feel free to contact me.
//             </p>

//             <textarea
//               className="contact__field contact__field--message"
//               name="message"
//               placeholder="Message"
//               rows={5}
//               value={form.message}
//               onChange={onChange}
//               required
//             />
//             <button className="contact__cta contact__submit" type="submit">
//               Submit
//             </button>
//           </div>
//         </form>
//       </motion.div>
//     </section>
//   );
// }

// import { useState } from 'react';
// import { motion } from 'framer-motion';
// import AlienCatcher from './AlienCatcher';
// import { social } from '../data/profile';
// import { useReveal } from '../hooks/useReveal';
// import './Contact.css';

// const EASE = [0.16, 1, 0.3, 1];

// export default function Contact() {
//   const [ref, inView] = useReveal(0.3);
//   const [form, setForm] = useState({ name: '', email: '', message: '' });

//   const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

//   // Placeholder submit: opens the visitor's mail client with the form filled in.
//   // Swap this for Formspree / EmailJS / Web3Forms / your own endpoint when ready.
//   const onSubmit = (e) => {
//     e.preventDefault();
//     const subject = encodeURIComponent(`Portfolio query from ${form.name}`);
//     const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
//     window.location.href = `mailto:${social.email}?subject=${subject}&body=${body}`;
//   };

//   return (
//     <section className="contact" id="contact" ref={ref}>
//       {/* Top: game area (existing background lines kept) */}
//       <div className="contact__game" id="contact-game">
//         <svg className="contact__lines" viewBox="0 0 1200 700" preserveAspectRatio="none" aria-hidden="true">
//           <line x1="0" y1="350" x2="1200" y2="350" stroke="var(--line-on-dark-soft)" strokeWidth="1" />
//           <line x1="600" y1="0" x2="600" y2="700" stroke="var(--line-on-dark-soft)" strokeWidth="1" />
//           <motion.circle
//             cx="600" cy="350" r="260"
//             fill="none" stroke="var(--line-on-dark-soft)" strokeWidth="1"
//             animate={{ rotate: 360 }}
//             transition={{ duration: 70, repeat: Infinity, ease: 'linear' }}
//             style={{ transformOrigin: '600px 350px' }}
//           />
//         </svg>

//         <AlienCatcher />
//       </div>

//       {/* Bottom: contact form */}
//       <motion.div
//         className="contact__form-wrap"
//         initial={{ opacity: 0, y: 30 }}
//         animate={inView ? { opacity: 1, y: 0 } : {}}
//         transition={{ duration: 1, ease: EASE }}
//       >
//         <form className="contact__form" onSubmit={onSubmit}>
//           <div className="contact__col contact__col--left">
//             <span className="eyebrow contact__eyebrow">Contact</span>
//             <h2 className="contact__heading">Let's Connect</h2>

//             <input
//               className="contact__field"
//               type="text"
//               name="name"
//               placeholder="Full Name"
//               autoComplete="name"
//               value={form.name}
//               onChange={onChange}
//               required
//             />
//             <input
//               className="contact__field"
//               type="email"
//               name="email"
//               placeholder="Email Address"
//               autoComplete="email"
//               value={form.email}
//               onChange={onChange}
//               required
//             />
//           </div>

//           <div className="contact__col contact__col--right">
//             <p className="contact__intro">
//               If you are interested in working together or have a project idea, feel free to contact me.
//             </p>

//             <textarea
//               className="contact__field contact__field--message"
//               name="message"
//               placeholder="Message"
//               rows={5}
//               value={form.message}
//               onChange={onChange}
//               required
//             />
//             <button className="contact__cta contact__submit" type="submit">
//               Submit
//             </button>
//           </div>
//         </form>
//       </motion.div>
//     </section>
//   );
// }

import { useState } from 'react';
import { motion } from 'framer-motion';
import AlienCatcher from './AlienCatcher';
import { useReveal } from '../hooks/useReveal';
import './Contact.css';

const EASE = [0.16, 1, 0.3, 1];

// Replace this with your actual Formspree endpoint
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mkoeerdo';

export default function Contact() {
  const [ref, inView] = useReveal(0.3);

  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState('');

  const onChange = (e) => {
    setForm((f) => ({
      ...f,
      [e.target.name]: e.target.value,
    }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);
    setStatus('');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: new FormData(e.target),
      });

      const result = await response.json();

      if (response.ok) {
        setStatus('Message sent successfully!');
        setForm({
          name: '',
          email: '',
          message: '',
        });
      } else {
        setStatus(
          result.errors?.[0]?.message ||
          'Something went wrong. Please try again.'
        );
      }
    } catch (error) {
      setStatus('Unable to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact" id="contact" ref={ref}>
      {/* Existing game area */}
      <div className="contact__game" id="contact-game">
        <svg
          className="contact__lines"
          viewBox="0 0 1200 700"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line
            x1="0"
            y1="350"
            x2="1200"
            y2="350"
            stroke="var(--line-on-dark-soft)"
            strokeWidth="1"
          />

          <line
            x1="600"
            y1="0"
            x2="600"
            y2="700"
            stroke="var(--line-on-dark-soft)"
            strokeWidth="1"
          />

          <motion.circle
            cx="600"
            cy="350"
            r="260"
            fill="none"
            stroke="var(--line-on-dark-soft)"
            strokeWidth="1"
            animate={{ rotate: 360 }}
            transition={{
              duration: 70,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{ transformOrigin: '600px 350px' }}
          />
        </svg>

        <AlienCatcher />
      </div>

      {/* Existing contact form */}
      <motion.div
        className="contact__form-wrap"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: EASE }}
      >
        <form
          className="contact__form"
          onSubmit={onSubmit}
        >
          <div className="contact__col contact__col--left">
            <span className="eyebrow contact__eyebrow">
              Contact
            </span>

            <h2 className="contact__heading">
              Let's Connect
            </h2>

            <input
              className="contact__field"
              type="text"
              name="name"
              placeholder="Full Name"
              autoComplete="name"
              value={form.name}
              onChange={onChange}
              required
            />

            <input
              className="contact__field"
              type="email"
              name="email"
              placeholder="Email Address"
              autoComplete="email"
              value={form.email}
              onChange={onChange}
              required
            />
          </div>

          <div className="contact__col contact__col--right">
            <p className="contact__intro">
              If you are interested in working together or have a project idea, feel free to contact me.
            </p>

            <textarea
              className="contact__field contact__field--message"
              name="message"
              placeholder="Message"
              rows={5}
              value={form.message}
              onChange={onChange}
              required
            />

            <button
              className="contact__cta contact__submit"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending...' : 'Submit'}
            </button>

            {status && (
              <p role="status" aria-live="polite">
                {status}
              </p>
            )}
          </div>
        </form>
      </motion.div>
    </section>
  );
}
