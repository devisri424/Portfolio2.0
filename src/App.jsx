// import { useEffect, useState } from 'react';
// import IntroReveal from './components/IntroReveal';
// import TornReveal from './components/TornReveal';
// import Header from './components/Header';
// import Hero from './components/Hero';
// import Education from './components/Education';
// import Skills from './components/Skills';
// import CodingProfiles from './components/CodingProfiles';
// import Projects from './components/Projects';
// import Blogs from './components/Blogs';
// import Certifications from './components/Certifications';
// import Achievements from './components/Achievements';
// import Contact from './components/Contact';
// import Footer from './components/Footer';
// import { profile } from './data/profile';

// const SECTION_IDS = [
//   'about',
//   'skills',
//   'projects',
//   'blog',
//   'certifications',
//   'achievements',
//   'contact',
// ];

// export default function App() {
//   const [introDone, setIntroDone] = useState(false); // stars finished
//   const [tornDone, setTornDone] = useState(false); // tear finished (false again when intro returns)
//   const [activeSection, setActiveSection] = useState('');

//   useEffect(() => {
//     if (!tornDone) return;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) setActiveSection(entry.target.id);
//         });
//       },
//       { rootMargin: '-45% 0px -45% 0px' }
//     );

//     SECTION_IDS.forEach((id) => {
//       const el = document.getElementById(id);
//       if (el) observer.observe(el);
//     });

//     return () => observer.disconnect();
//   }, [tornDone]);

//   // Page scroll is locked while the intro page is showing
//   useEffect(() => {
//     document.body.style.overflow = tornDone ? '' : 'hidden';
//     return () => {
//       document.body.style.overflow = '';
//     };
//   }, [tornDone]);

//   return (
//     <>
//       <IntroReveal onDone={() => setIntroDone(true)} />

//       <TornReveal
//         intro={<Hero ready={introDone} />}
//         enabled={introDone}
//         onDone={() => setTornDone(true)}
//         onReturn={() => setTornDone(false)}
//       >
//         <Header activeSection={activeSection} name={profile.name} />
//         <main>
//           <Education />
//           <Skills />
//           <CodingProfiles />
//           <Projects />
//           <Blogs />
//           <Certifications />
//           <Achievements />
//           <Contact />
//         </main>
//         <Footer />
//       </TornReveal>
//     </>
//   );
// }
// import { useEffect, useState } from 'react';
// import IntroReveal from './components/IntroReveal';
// import TornReveal from './components/TornReveal';
// import Header from './components/Header';
// import Hero from './components/Hero';
// import Education from './components/Education';
// import Skills from './components/Skills';
// import CodingProfiles from './components/CodingProfiles';
// import Projects from './components/Projects';
// import Blogs from './components/Blogs';
// import Certifications from './components/Certifications';
// import Achievements from './components/Achievements';
// import Contact from './components/Contact';
// import Footer from './components/Footer';
// import { profile } from './data/profile';

// const SECTION_IDS = [
//   'about',
//   'skills',
//   'projects',
//   'blog',
//   'certifications',
//   'achievements',
//   'contact',
// ];

// export default function App() {
//   const [introDone, setIntroDone] = useState(false);
//   const [tornDone, setTornDone] = useState(false);
//   const [activeSection, setActiveSection] = useState('');

//   // Navigation control
//   const [navTarget, setNavTarget] = useState('');
//   const [skipReveal, setSkipReveal] = useState(false);
//   const [revealAbout, setRevealAbout] = useState(false);

//   // Handle navigation from Header
//   const handleNavigate = (id) => {
//     setNavTarget(id);

//     if (id === 'about') {
//       setSkipReveal(false);
//       setRevealAbout(true);
//     } else {
//       setRevealAbout(false);
//       setSkipReveal(true);
//     }
//   };

//   // Scroll to selected section after the intro is finished
//   useEffect(() => {
//     if (!tornDone || !navTarget) return;

//     const target = document.getElementById(navTarget);

//     if (target) {
//       target.scrollIntoView({
//         behavior: 'smooth',
//         block: 'start',
//       });
//     }

//     setNavTarget('');
//     setSkipReveal(false);
//     setRevealAbout(false);
//   }, [tornDone, navTarget]);

//   // Track active section
//   useEffect(() => {
//     if (!tornDone) return;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setActiveSection(entry.target.id);
//           }
//         });
//       },
//       {
//         rootMargin: '-45% 0px -45% 0px',
//       }
//     );

//     SECTION_IDS.forEach((id) => {
//       const el = document.getElementById(id);
//       if (el) observer.observe(el);
//     });

//     return () => observer.disconnect();
//   }, [tornDone]);

//   // Lock scrolling while intro is showing
//   useEffect(() => {
//     document.body.style.overflow = tornDone ? '' : 'hidden';

//     return () => {
//       document.body.style.overflow = '';
//     };
//   }, [tornDone]);

//   return (
//     <>
//       <IntroReveal onDone={() => setIntroDone(true)} />

//       <TornReveal
//         intro={<Hero ready={introDone} />}
//         enabled={introDone}
//         onDone={() => setTornDone(true)}
//         onReturn={() => setTornDone(false)}
//         skipReveal={skipReveal}
//         revealAbout={revealAbout}
//       >
//         <Header
//           activeSection={activeSection}
//           name={profile.name}
//           onNavigate={handleNavigate}
//         />

//         <main>
//           <Education />
//           <Skills />
//           <CodingProfiles />
//           <Projects />
//           <Blogs />
//           <Certifications />
//           <Achievements />
//           <Contact />
//         </main>

//         <Footer />
//       </TornReveal>
//     </>
//   );
// }


// import { useEffect, useState } from 'react';
// import IntroReveal from './components/IntroReveal';
// import TornReveal from './components/TornReveal';
// import Header from './components/Header';
// import Hero from './components/Hero';
// import Education from './components/Education';
// import Skills from './components/Skills';
// import CodingProfiles from './components/CodingProfiles';
// import Projects from './components/Projects';
// import Blogs from './components/Blogs';
// import Certifications from './components/Certifications';
// import Achievements from './components/Achievements';
// import Contact from './components/Contact';
// import Footer from './components/Footer';
// import { profile } from './data/profile';

// const SECTION_IDS = [
//   'about',
//   'skills',
//   'projects',
//   'blog',
//   'certifications',
//   'achievements',
//   'contact',
// ];

// export default function App() {
//   const [introDone, setIntroDone] = useState(false);
//   const [tornDone, setTornDone] = useState(false);
//   const [activeSection, setActiveSection] = useState('');

//   // Navigation control
//   const [navTarget, setNavTarget] = useState('');
//   const [skipReveal, setSkipReveal] = useState(false);
//   const [revealAbout, setRevealAbout] = useState(false);

//   // Handle navigation from Header
//   const handleNavigate = (id) => {
//     setNavTarget(id);

//     if (id === 'about') {
//       setSkipReveal(false);
//       setRevealAbout(true);
//     } else {
//       setRevealAbout(false);
//       setSkipReveal(true);
//     }
//   };

//   // Scroll to selected section after intro is finished
//   useEffect(() => {
//     if (!tornDone || !navTarget) return;

//     if (navTarget === 'top') {
//       window.scrollTo({
//         top: 0,
//         behavior: 'smooth',
//       });
//     } else {
//       const target = document.getElementById(navTarget);

//       if (target) {
//         target.scrollIntoView({
//           behavior: 'smooth',
//           block: 'start',
//         });
//       }
//     }

//     setNavTarget('');
//     setSkipReveal(false);
//     setRevealAbout(false);
//   }, [tornDone, navTarget]);

//   // Track active section
//   useEffect(() => {
//     if (!tornDone) return;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setActiveSection(entry.target.id);
//           }
//         });
//       },
//       {
//         rootMargin: '-45% 0px -45% 0px',
//       }
//     );

//     SECTION_IDS.forEach((id) => {
//       const element = document.getElementById(id);

//       if (element) {
//         observer.observe(element);
//       }
//     });

//     return () => observer.disconnect();
//   }, [tornDone]);

//   // Lock scrolling while intro is showing
//   useEffect(() => {
//     document.body.style.overflow = tornDone ? '' : 'hidden';

//     return () => {
//       document.body.style.overflow = '';
//     };
//   }, [tornDone]);

//   return (
//     <>
//       <IntroReveal onDone={() => setIntroDone(true)} />

//       <TornReveal
//         intro={<Hero ready={introDone} />}
//         enabled={introDone}
//         onDone={() => setTornDone(true)}
//         onReturn={() => setTornDone(false)}
//         skipReveal={skipReveal}
//         revealAbout={revealAbout}
//       >
//         <Header
//           activeSection={activeSection}
//           name={profile.name}
//           onNavigate={handleNavigate}
//           onHero={!tornDone}
//         />

//         <main>
//           <Education />
//           <Skills />
//           <CodingProfiles />
//           <Projects />
//           <Blogs />
//           <Certifications />
//           <Achievements />
//           <Contact />
//         </main>

//         <Footer />
//       </TornReveal>
//     </>
//   );
// }



// import { useEffect, useState } from 'react';

// import IntroReveal from './components/IntroReveal';
// import TornReveal from './components/TornReveal';
// import Header from './components/Header';
// import Hero from './components/Hero';

// import Education from './components/Education';
// import Skills from './components/Skills';
// import CodingProfiles from './components/CodingProfiles';
// import Projects from './components/Projects';
// import Blogs from './components/Blogs';
// import Certifications from './components/Certifications';
// import Achievements from './components/Achievements';
// import Contact from './components/Contact';
// import Footer from './components/Footer';

// import { profile } from './data/profile';

// const SECTION_IDS = [
//   'about',
//   'skills',
//   'projects',
//   'blog',
//   'certifications',
//   'achievements',
//   'contact',
// ];

// export default function App() {
//   const [introDone, setIntroDone] = useState(false);
//   const [tornDone, setTornDone] = useState(false);

//   const [activeSection, setActiveSection] = useState('');

//   // Navigation state
//   const [navTarget, setNavTarget] = useState('');
//   const [skipReveal, setSkipReveal] = useState(false);
//   const [revealAbout, setRevealAbout] = useState(false);

//   // Handle navigation from Header
//   const handleNavigate = (id) => {
//     setNavTarget(id);

//     if (id === 'about') {
//       setSkipReveal(false);
//       setRevealAbout(true);
//     } else {
//       setRevealAbout(false);
//       setSkipReveal(true);
//     }
//   };

//   // Navigate to selected section
//   useEffect(() => {
//     if (!tornDone || !navTarget) return;

//     if (navTarget === 'top') {
//       window.scrollTo({
//         top: 0,
//         behavior: 'smooth',
//       });
//     } else {
//       const target = document.getElementById(navTarget);

//       if (target) {
//         target.scrollIntoView({
//           behavior: 'smooth',
//           block: 'start',
//         });
//       }
//     }

//     setNavTarget('');
//     setSkipReveal(false);
//     setRevealAbout(false);
//   }, [tornDone, navTarget]);

//   // Track the active section while scrolling
//   useEffect(() => {
//     if (!tornDone) return;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setActiveSection(entry.target.id);
//           }
//         });
//       },
//       {
//         rootMargin: '-45% 0px -45% 0px',
//       }
//     );

//     SECTION_IDS.forEach((id) => {
//       const element = document.getElementById(id);

//       if (element) {
//         observer.observe(element);
//       }
//     });

//     return () => observer.disconnect();
//   }, [tornDone]);

//   // Lock scrolling while the intro is showing
//   useEffect(() => {
//     document.body.style.overflow = tornDone ? '' : 'hidden';

//     return () => {
//       document.body.style.overflow = '';
//     };
//   }, [tornDone]);

//   return (
//     <>
//       <IntroReveal
//         onDone={() => setIntroDone(true)}
//       />

//       <TornReveal
//         intro={<Hero ready={introDone} />}
//         enabled={introDone}
//         onDone={() => setTornDone(true)}
//         onReturn={() => setTornDone(false)}
//         skipReveal={skipReveal}
//         revealAbout={revealAbout}
//       >
//         <Header
//           activeSection={activeSection}
//           name={profile.name}
//           onNavigate={handleNavigate}
//           onHero={!tornDone}
//         />

//         <main>
//           <Education />
//           <Skills />
//           <CodingProfiles />
//           <Projects />
//           <Blogs />
//           <Certifications />
//           <Achievements />
//           <Contact />
//         </main>

//         <Footer />
//       </TornReveal>
//     </>
//   );
// }
// import { useEffect, useLayoutEffect, useState } from 'react';

// import IntroReveal from './components/IntroReveal';
// import TornReveal from './components/TornReveal';
// import Header from './components/Header';
// import Hero from './components/Hero';

// import Education from './components/Education';
// import Skills from './components/Skills';
// import CodingProfiles from './components/CodingProfiles';
// import Projects from './components/Projects';
// import Blogs from './components/Blogs';
// import Certifications from './components/Certifications';
// import Achievements from './components/Achievements';
// import Contact from './components/Contact';
// import Footer from './components/Footer';

// import { profile } from './data/profile';

// const SECTION_IDS = [
//   'about',
//   'skills',
//   'projects',
//   'blog',
//   'certifications',
//   'achievements',
//   'contact',
// ];

// export default function App() {
//   const [introDone, setIntroDone] = useState(false);
//   const [tornDone, setTornDone] = useState(false);

//   const [activeSection, setActiveSection] = useState('');

//   // Navigation state
//   const [navTarget, setNavTarget] = useState('');
//   const [skipReveal, setSkipReveal] = useState(false);
//   const [revealAbout, setRevealAbout] = useState(false);

//   // While the star intro plays, header, DS logo, menu and footer stay hidden.
//   // useLayoutEffect runs before the first paint, so nothing flashes on load.
//   useLayoutEffect(() => {
//     document.body.dataset.intro = introDone ? 'done' : 'playing';
//     return () => {
//       delete document.body.dataset.intro;
//     };
//   }, [introDone]);

//   // Handle navigation from Header
//   const handleNavigate = (id) => {
//     setNavTarget(id);

//     if (id === 'about') {
//       setSkipReveal(false);
//       setRevealAbout(true);
//     } else {
//       setRevealAbout(false);
//       setSkipReveal(true);
//     }
//   };

//   // Navigate to selected section
//   useEffect(() => {
//     if (!tornDone || !navTarget) return;

//     if (navTarget === 'top') {
//       window.scrollTo({
//         top: 0,
//         behavior: 'smooth',
//       });
//     } else {
//       const target = document.getElementById(navTarget);

//       if (target) {
//         target.scrollIntoView({
//           behavior: 'smooth',
//           block: 'start',
//         });
//       }
//     }

//     setNavTarget('');
//     setSkipReveal(false);
//     setRevealAbout(false);
//   }, [tornDone, navTarget]);

//   // Track the active section while scrolling
//   useEffect(() => {
//     if (!tornDone) return;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setActiveSection(entry.target.id);
//           }
//         });
//       },
//       {
//         rootMargin: '-45% 0px -45% 0px',
//       }
//     );

//     SECTION_IDS.forEach((id) => {
//       const element = document.getElementById(id);

//       if (element) {
//         observer.observe(element);
//       }
//     });

//     return () => observer.disconnect();
//   }, [tornDone]);

//   // Lock scrolling while the intro is showing
//   useEffect(() => {
//     document.body.style.overflow = tornDone ? '' : 'hidden';

//     return () => {
//       document.body.style.overflow = '';
//     };
//   }, [tornDone]);

//   return (
//     <>
//       <IntroReveal
//         onDone={() => setIntroDone(true)}
//       />

//       <TornReveal
//         intro={<Hero ready={introDone} />}
//         enabled={introDone}
//         onDone={() => setTornDone(true)}
//         onReturn={() => setTornDone(false)}
//         skipReveal={skipReveal}
//         revealAbout={revealAbout}
//       >
//         <Header
//           activeSection={activeSection}
//           name={profile.name}
//           onNavigate={handleNavigate}
//           onHero={!tornDone}
//           ready={introDone}
//         />

//         <main>
//           <Education />
//           <Skills />
//           <CodingProfiles />
//           <Projects />
//           <Blogs />
//           <Certifications />
//           <Achievements />
//           <Contact />
//         </main>

//         <Footer />
//       </TornReveal>
//     </>
//   );
// }


import {
  useEffect,
  useLayoutEffect,
  useState,
} from 'react';

import IntroReveal from './components/IntroReveal';
import TornReveal from './components/TornReveal';
import Header from './components/Header';
import Hero from './components/Hero';

import Education from './components/Education';
import Skills from './components/Skills';
import CodingProfiles from './components/CodingProfiles';
import Projects from './components/Projects';
import Blogs from './components/Blogs';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

import { profile } from './data/profile';

const SECTION_IDS = [
  'about',
  'skills',
  'projects',
  'blog',
  'certifications',
  'achievements',
  'contact',
];

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [tornDone, setTornDone] = useState(false);

  const [activeSection, setActiveSection] = useState('');

  // Navigation state
  const [navTarget, setNavTarget] = useState('');
  const [skipReveal, setSkipReveal] = useState(false);
  const [revealAbout, setRevealAbout] = useState(false);

  // Hide header and other elements during star intro
  useLayoutEffect(() => {
    document.body.dataset.intro = introDone
      ? 'done'
      : 'playing';

    return () => {
      delete document.body.dataset.intro;
    };
  }, [introDone]);

  // Handle navigation from Hero and Header
  const handleNavigate = (id) => {
    setNavTarget(id);

    if (id === 'about') {
      setSkipReveal(false);
      setRevealAbout(true);
    } else {
      setRevealAbout(false);
      setSkipReveal(true);
    }
  };

  // Navigate to selected section
  useEffect(() => {
    if (!tornDone || !navTarget) return;

    if (navTarget === 'top') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    } else {
      const target = document.getElementById(navTarget);

      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    }

    setNavTarget('');
    setSkipReveal(false);
    setRevealAbout(false);
  }, [tornDone, navTarget]);

  // Track active section while scrolling
  useEffect(() => {
    if (!tornDone) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-45% 0px -45% 0px',
      }
    );

    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);

      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [tornDone]);

  // Lock scrolling while intro is showing
  useEffect(() => {
    document.body.style.overflow = tornDone
      ? ''
      : 'hidden';

    return () => {
      document.body.style.overflow = '';
    };
  }, [tornDone]);

  return (
    <>
      <IntroReveal
        onDone={() => setIntroDone(true)}
      />

      <TornReveal
        intro={
          <Hero
            ready={introDone}
            onNavigate={handleNavigate}
          />
        }
        enabled={introDone}
        onDone={() => setTornDone(true)}
        onReturn={() => setTornDone(false)}
        skipReveal={skipReveal}
        revealAbout={revealAbout}
      >
        <Header
          activeSection={activeSection}
          name={profile.name}
          onNavigate={handleNavigate}
          onHero={!tornDone}
          ready={introDone}
        />

        <main>
          <Education />
          <Skills />
          <CodingProfiles />
          <Projects />
          <Blogs />
          <Certifications />
          <Achievements />
          <Contact />
        </main>

        <Footer />
      </TornReveal>
    </>
  );
}
