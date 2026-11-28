import photo from '../assets/profile/photo.png';

export const profile = {
  name: 'Devi Sri R',
  role: 'AI Engineer',
  age: 24,
  status: 'Currently in my third year of college, studying and building projects in software development.',
  intro:"I'm a third-year B.Tech student in Artificial Intelligence and Data Science with a curiosity for AI and technology. I enjoy building projects, experimenting with AI tools, exploring integrations, and learning new technologies that help me turn ideas into working applications.",
  photo: photo, // e.g. '/src/assets/profile/photo.jpg'

  // Shown in the About card as two short paragraphs.
  bio: [
    "I'm a B.Tech student in Artificial Intelligence and Data Science, and my journey into AI began with curiosity. I enjoy exploring AI technologies, working with Python, building projects, and experimenting with different AI tools and integrations. I love learning new things, trying out ideas, and discovering what I can create with AI."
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