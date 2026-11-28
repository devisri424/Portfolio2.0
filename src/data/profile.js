import photo from '../assets/profile/photo.png';

export const profile = {
  name: 'Devi Sri R',
  role: 'AI Engineer',
  age: 24,
  status: 'Currently in my third year of college, studying and building projects in software development.',
  intro:
    "I am an aspiring AI Engineer and third-year college student passionate about building AI-powered applications and solving real-world problems through technology. I enjoy exploring new tools, developing creative software solutions, and continuously learning about AI, machine learning, and software development.",
  photo: photo, // e.g. '/src/assets/profile/photo.jpg'

  // Shown in the About card as two short paragraphs.
  bio: [
    "I'm a B.Tech student in Artificial Intelligence and Data Science with a deep passion for building intelligent systems that solve real-world problems. My journey into ML started with curiosity — and quickly became a craft.",
    'I am passionate about Python, data science, and artificial intelligence. I enjoy building projects, exploring datasets, participating in hackathons, and continuously learning new technologies to enhance my skills.',
  ],

  // Small tag chips under the bio.
  highlights: [
    { icon: 'brain', label: 'ML & AI Passion' },
    { icon: 'code', label: 'Python & Data Science' },
    { icon: 'grad', label: 'Self-Learner' },
  ],
};

export const social = {
  email: 'devisriwork24@gmail.com',
  linkedin: 'https://www.linkedin.com/in/devisri-r',
  github: 'https://github.com/devisri424',
  resume: 'https://drive.google.com/drive/folders/10__yivGQ-YW7DrAsCSNCUtAAd_EnfM3Y?usp=drive_link',
  youtube: 'http://www.youtube.com/@DeviSri-d2c',
};