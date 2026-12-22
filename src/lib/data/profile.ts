export interface Skill {
  name: string;
  img: string;
  link: string;
}

export interface InterestField {
  interest: string;
}

export interface WorkExperienceTimeline {
  title: {
    from: string;
    to: string | null;
  };
  descriptionLines?: string[];
}

export const skillCategories: { key: string; skills: Skill[] }[] = [
  {
    key: "frontend",
    skills: [
      {
        name: "Next.js",
        img: "https://b.top4top.io/p_2451yjef86.png",
        link: "https://nextjs.org/",
      },
      {
        name: "React",
        img: "https://l.top4top.io/p_2450h8wpt5.png",
        link: "https://reactjs.org/",
      },
      {
        name: "Vue.js",
        img: "https://img.icons8.com/color/48/000000/vue-js.png",
        link: "https://vuejs.org/",
      },
      {
        name: "Astro",
        img: "https://i.top4top.io/p_2451m5n6r1.png",
        link: "https://astro.build/",
      },
      {
        name: "TypeScript",
        img: "https://img.icons8.com/color/48/000000/typescript.png",
        link: "https://www.typescriptlang.org/",
      },
      {
        name: "JavaScript",
        img: "https://img.icons8.com/color/48/000000/javascript.png",
        link: "https://www.javascript.com/",
      },
      {
        name: "HTML",
        img: "https://img.icons8.com/color/48/000000/html-5.png",
        link: "https://www.w3schools.com/html/",
      },
      {
        name: "CSS",
        img: "https://img.icons8.com/color/48/000000/css3.png",
        link: "https://www.w3schools.com/css/",
      },
      {
        name: "Tailwind CSS",
        img: "https://l.top4top.io/p_24514xxow7.png",
        link: "https://tailwindcss.com/",
      },
      {
        name: "Sass",
        img: "https://img.icons8.com/color/48/000000/sass.png",
        link: "https://sass-lang.com/",
      },
      {
        name: "Bootstrap",
        img: "https://img.icons8.com/color/48/000000/bootstrap.png",
        link: "https://getbootstrap.com/",
      },
      {
        name: "Material UI",
        img: "https://img.icons8.com/color/48/000000/material-ui.png",
        link: "https://material-ui.com/",
      },
      {
        name: "ShadCN UI",
        img: "https://avatars.githubusercontent.com/u/139895814?s=200&v=4",
        link: "https://ui.shadcn.com/",
      },
      {
        name: "Redux",
        img: "https://img.icons8.com/color/48/000000/redux.png",
        link: "https://redux.js.org/",
      },
    ],
  },
  {
    key: "backend",
    skills: [
      {
        name: "Node.js",
        img: "https://c.top4top.io/p_24518wn0a7.png",
        link: "https://nodejs.org/en/",
      },
      {
        name: "Nest.js",
        img: "https://a.top4top.io/p_2451gd4md5.png",
        link: "https://nestjs.com/",
      },
      {
        name: "Express.js",
        img: "https://img.icons8.com/color/48/000000/express.png",
        link: "https://expressjs.com/",
      },
      {
        name: "GraphQL",
        img: "https://l.top4top.io/p_2451uyb0g4.png",
        link: "https://graphql.org/",
      },
    ],
  },
  {
    key: "databases",
    skills: [
      {
        name: "PostgreSQL",
        img: "https://d.top4top.io/p_2451rkpfk8.png",
        link: "https://www.postgresql.org/",
      },
      {
        name: "MongoDB",
        img: "https://img.icons8.com/color/48/000000/mongodb.png",
        link: "https://www.mongodb.com/",
      },
      {
        name: "MySQL",
        img: "https://img.icons8.com/color/48/000000/mysql-logo.png",
        link: "https://www.mysql.com/",
      },
      {
        name: "Firebase",
        img: "https://img.icons8.com/color/48/000000/firebase.png",
        link: "https://firebase.google.com/",
      },
      {
        name: "Supabase",
        img: "https://j.top4top.io/p_263731n2n1.png",
        link: "https://supabase.com/",
      },
      {
        name: "Prisma",
        img: "https://e.top4top.io/p_2451iz5x39.png",
        link: "https://www.prisma.io/",
      },
    ],
  },
  {
    key: "infrastructure",
    skills: [
      {
        name: "Docker",
        img: "https://img.icons8.com/color/48/000000/docker.png",
        link: "https://www.docker.com/",
      },
      {
        name: "DigitalOcean",
        img: "https://a.top4top.io/p_33290t5o91.png",
        link: "https://www.digitalocean.com/",
      },
    ],
  },
  {
    key: "mobileDesktop",
    skills: [
      {
        name: "Capacitor.js",
        img: "https://capacitorjs.com/docs/img/components/product-dropdown/logo-dark.png",
        link: "https://capacitorjs.com/",
      },
      {
        name: "Electron",
        img: "https://k.top4top.io/p_24518f9qo3.png",
        link: "https://www.electronjs.org/",
      },
      {
        name: "React Native",
        img: "https://j.top4top.io/p_2451r74tj2.png",
        link: "https://reactnative.dev/",
      },
    ],
  },
];

export const fieldOfInterest: InterestField[] = [
  { interest: "Web Development" },
  { interest: "Mobile Development" },
  { interest: "Building Startups From A to Z" },
  { interest: "AI Integration" },
];

export const workExperience: WorkExperienceTimeline[] = [
  {
    title: {
      // NOTE: Date(Month - Day - Year)
      from: "12-1-2018",
      to: "12-30-2020",
    },
    descriptionLines: ["Freelancing.", "Web Design.", "Graphic Design."],
  },
  {
    title: {
      from: "1-1-2021",
      to: "12-12-2021",
    },
    descriptionLines: [
      "Worked at Bob Apps Tech Company for IT Solutions.",
      "Full Stack Web Developer.",
      "MEVN Stack.",
    ],
  },
  {
    title: {
      from: "12-13-2021",
      to: "3-27-2022",
    },
    descriptionLines: [
      "Freelancing.",
      "Web Development.",
      "APIs.",
      "Software Consultancy.",
    ],
  },
  {
    title: {
      from: "3-28-2022",
      to: "6-28-2022",
    },
    descriptionLines: [
      "Personal Trainer.",
      "Object Oriented Programming.",
      "Data Structures and Algorithms.",
      "Programming with Java.",
    ],
  },
  {
    title: {
      from: "7-1-2022",
      to: "1-27-2023",
    },
    descriptionLines: [
      "Freelancing.",
      "Web Development.",
      "APIs.",
      "Software Consultancy.",
    ],
  },
  {
    title: {
      from: "2-1-2023",
      to: "8-1-2023",
    },
    descriptionLines: [
      "Worked at Zevi AI.",
      "Frontend Engineer.",
      "Building rich user interfaces and components using React.",
      "Converting UI designs into scalable React components.",
      "Documentation pages using Docusaurus and React.",
    ],
  },
  {
    title: {
      from: "10-23-2024",
      to: null,
    },
    descriptionLines: [
      "Working At SaaS Tech.",
      "Lead Software Engineer.",
      "Building startups and projects from A to Z.",
      "Fixing, enhancing, and optimizing software products.",
      "Leading and mentoring software developers, ensuring polished skills under best software practices and patterns.",
    ],
  },
  {
    title: {
      from: "05-01-2025",
      to: null,
    },
    descriptionLines: [
      "Working At Wasel Company.",
      "Lead Software Engineer.",
      "Building high-quality web and mobile apps for the company from A to Z.",
      "Ensuring well-designed, adaptable, and maintainable database systems, taking business requirements into consideration.",
      "Architected and scaled a modular SaaS ecosystem for NestJS and React, enabling multiple vertical-specific products to share core services and UI components while maintaining strict data isolation, independent deployment, and domain fidelity.",
      "Proactively spotting risks and proposing actionable, well-reasoned solutions.",
      "Leading and mentoring the frontend and backend teams, ensuring polished skills under the best software practices and patterns.",
      "Scrum board monitoring and team management.",
      "Interviewing joiners with a well-analyzed custom strategy carrying an accuracy of 96.30%.",
    ],
  },
].sort((a, b) => {
  const dateA = new Date(a.title.from);
  const dateB = new Date(b.title.from);
  return dateB.getTime() - dateA.getTime();
});
