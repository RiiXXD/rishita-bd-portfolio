// Start here when you want to personalize the portfolio.
export const PROFILE = {
  firstName: 'Rishita',
  fullName: 'Rishita Mukherjee',
  title: 'ServiceNow Developer + Full-Stack Developer',
  location: 'New Delhi, India',
  tagline: 'developer by day, curious human always',
  year: 2027,
  linkedinUrl: 'https://www.linkedin.com/search/results/people/?keywords=Rishita%20Mukherjee',
  portraitPath: 'art/portrait.JPG',
  resumePath: 'files/RishitaMukherjeeResume-2.pdf',
  about: [
    "Hey, I'm Rishita Mukherjee! I build enterprise workflows on ServiceNow and experiment with the creative possibilities of the web.",
    'My background spans platform development, administration, production support and a full-stack JavaScript foundation.',
  ],
  stats: [
    { value: '2+', label: 'years in ServiceNow' },
    { value: '90+', label: 'user stories delivered' },
    { value: '2', label: 'certifications' },
  ],
  certifications: ['CSA', 'CIS – Data Foundations (CMDB & CSDM)'],
  education: 'BCA, Masai School Full-Stack Development',
  contactIntro:
    "Better workflows, creative web experiences, or a conversation about technology. I'm all ears.",
  profileDownload: 'Rishita_Mukherjee_Profile.txt',
};

export const ARTWORK = {
  computer: 'art/computer.png',
  notebook: 'art/notebook.png',
  floppy: 'art/floppy.webp',
  wires: 'art/wires.webp',
  letter: 'art/letter.webp',
};

export const CHAPTERS = ['About', 'Work', 'Toolkit', 'Contact'];

export const WORK = [
  {
    title: 'Outage Impact Radar',
    subtitle: 'ServiceNow development',
    archiveSubtitle: 'ServiceNow platform',
    text: 'Automated Duplicate Incident Detection & Impact-Based Escalation Framework for ServiceNow',
    archiveText: 'Auto-linking to a single master incident with real-time impact count tracking.',
    tags: ['ITSM', 'Service Catalog', 'Flow Designer', 'Scripting'],
    focus: [
      'Service Catalog and ITSM',
      'Client and server-side scripts',
      'Flow Designer and production support',
    ],
    color: '#d8ff56',
    liveLink: 'https://youtu.be/qXTBABszFf0?si=Mw97t8pZE5n9irPE',
    link: 'https://github.com/RiiXXD/IT-Service-Desk-Automation#outage-impact-radar',
  },
  {
    title: 'ShopSphere Online Shopping Service',
    subtitle: 'CMDB & integrations',
    archiveSubtitle: 'Data & integrations',
    text: ' online shopping service from the customer-facing application service down to its supporting applications and Linux servers.',
    archiveText: 'Working with configuration data, service relationships and connected platforms.',
    tags: ['CMDB', 'CSDM', 'REST APIs', 'IntegrationHub'],
    focus: ['CMDB and CSDM', 'REST APIs and IntegrationHub', 'Data mapping and troubleshooting'],
    color: '#ffb5df',
    link: 'https://github.com/RiiXXD/CMDB---ShopSphere-Online-Shopping-Service',
  },
  {
    title: 'The creative web - Portfolio',
    subtitle: 'React & full-stack',
    archiveSubtitle: 'React & the MERN stack',
    text: 'This portfolio showcases MERN based websites.',
    archiveText: 'Exploring interactive interfaces using illustrations, animation, and JavaScript.',
    tags: ['React', 'MERN', 'GSAP', 'CSS'],
    focus: [
      'This illustrated React portfolio',
      'Scroll-driven motion and accessibility',
      'Reusable full-stack components',
    ],
    color: '#f9ec66',
    liveLink: 'https://riixxd.github.io',
    link: 'https://github.com/RiiXXD/RiiXXD.github.io',
  },
];

export const SKILLS = [
  {
    name: 'Platform',
    group: 'Platform',
    text: 'Building reliable ServiceNow experiences, from service delivery to data foundations.',
    tags: ['ServiceNow', 'ITSM', 'HRSD', 'CMDB', 'CSDM', 'Service Catalog'],
  },
  {
    name: 'Automation',
    group: 'Automation',
    text: 'Connecting logic, data and workflows across business processes.',
    tags: [
      'JavaScript',
      'Flow Designer',
      'REST',
      'IntegrationHub',
      'Business Rules',
      'Script Includes',
    ],
  },
  {
    name: 'Creative web',
    group: 'Web',
    text: 'Making interfaces playful, responsive and useful through full-stack development and movement.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'HTML/CSS', 'GSAP'],
  },
];

export const STORY = [
  {
    date: 'The beginning',
    title: 'Learning how things work.',
    body: 'I completed my BCA and built a foundation in computer science, problem-solving and programming.',
  },
  {
    date: '2023–2024',
    title: 'From an idea to an app.',
    body: 'At Masai School, I explored full-stack development with JavaScript and the MERN stack, turning ideas into working web applications.',
  },
  {
    date: '2024 – present',
    title: 'Building better workflows.',
    body: 'I moved into ServiceNow engineering, where I work across platform development, administration, integrations and production support.',
  },
  {
    date: 'Always learning',
    title: 'The best of both worlds.',
    body: 'I earned the ServiceNow CSA and CIS – Data Foundations certifications. I continue exploring the intersection of enterprise technology and creative web development.',
  },
];
