export const navLinks = [
  {
    id: 1,
    name: 'Home',
    href: '#home',
  },
  {
    id: 2,
    name: 'About',
    href: '#about',
  },
  {
    id: 3,
    name: 'Work',
    href: '#work',
  },
  {
    id: 4,
    name: 'Contact',
    href: '#contact',
  },
];

export const clientReviews = [
  {
    id: 1,
    name: 'Rahul Misal',
    position: 'Founder and CEO, A2Z IT Hub',
    img: 'assets/rahul.jpg',
    review:
      'Sarfraz has grown remarkably since joining us as an intern and now serves as a Full Stack Engineer at A2Z IT Hub. His dedication, technical skills, and ability to work across the full development stack have made him an integral part of our team. He’s reliable, quick to adapt, and consistently delivers high-quality solutions.',
  },
  {
    id: 2,
    name: 'Nilesh Borkar',
    position: 'Founder and Director, A2Z IT Hub',
    img: 'assets/nilesh.jpg',
    review:
      'Sarfraz has proven to be a highly dependable and skilled developer. From his internship to his current role as a Full Stack Engineer, he has consistently shown a strong understanding of modern web technologies and a willingness to take initiative. His growth mindset and ability to handle complex tasks make him a valuable team member at A2Z IT Hub.',
  },
];

export const myProjects = [
  {
    title: 'ShopIT E-Commerce Web Application',
    desc: 'ShopIt is a full-featured e-commerce web application developed using the MERN stack. It offers a complete shopping experience for users and an admin dashboard for managing products, users, and orders.',
    subdesc:
      'ShopIt is a responsive e-commerce web app built with the MERN stack. It includes user authentication with JWT, product search and filtering, shopping cart, Stripe payment integration, and an admin dashboard for managing products, users, and orders. Images are uploaded via Cloudinary, and state is managed using Redux Toolkit.',
    href: 'https://shopit-mern-project.onrender.com',
    texture: '/textures/project/project1.mp4',
    logo: '/assets/shopit.png',
    logoStyle: {
      backgroundColor: '#2A1816',
      border: '0.2px solid #36201D',
      boxShadow: '0px 0px 60px 0px #AA3C304D',
    },
    spotlight: '/assets/spotlight1.png',
    tags: [
      {
        id: 1,
        name: 'React.js',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'Node.js',
        path: 'assets/nodejs.png',
      },
      {
        id: 3,
        name: 'Express',
        path: '/assets/express.png',
      },
      {
        id: 4,
        name: 'Mongo DB',
        path: '/assets/mongodb.png',
      },
    ],
  },
  {
    title: 'YelpCamp – Camping Site',
    desc: 'YelpCamp features user authentication with Passport.js, dynamic campground listings with image uploads via Cloudinary, and an interactive map integration using Mapbox. Users can register, log in, create new campgrounds, upload images, leave reviews, and manage their submissions.',
    subdesc:'YelpCamp features user authentication with Passport.js, dynamic campground listings with image uploads via Cloudinary, and an interactive map integration using Mapbox. Users can register, log in, create new campgrounds, upload images, leave reviews, and manage their submissions.',
    href: 'https://yelpcamp-project-e5te.onrender.com',
    texture: '/textures/project/project2.mp4',
    logo: '/assets/project-logo3.png',
    logoStyle: {
      backgroundColor: '#13202F',
      border: '0.2px solid #17293E',
      boxShadow: '0px 0px 60px 0px #2F6DB54D',
    },
    spotlight: '/assets/spotlight2.png',
    tags: [
      {
        id: 1,
        name: 'React.js',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'Node.js',
        path: 'assets/nodejs.png',
      },
      {
        id: 3,
        name: 'Express',
        path: '/assets/express.png',
      },
      {
        id: 4,
        name: 'Mongo DB',
        path: '/assets/mongodb.png',
      },
    ],
  },
  {
    title: 'Learning Management System',
    desc: 'LearnX is a modern Learning Management System (LMS) built using the MERN stack. It enables creators to launch and manage online courses while giving learners a seamless and structured platform to study, track progress, and engage with content.',
    subdesc:
      'LearnX supports full user authentication with JWT, role-based access (Admin, Instructor, Student), dynamic course creation, and secure video hosting via Cloudinary. It includes features like category-based course browsing, protected lesson playback, progress tracking, course reviews, announcements, and instructor dashboards.',
    href: 'https://learning-management-system-ufay.onrender.com',
    texture: '/textures/project/project3.mp4',
    logo: '/assets/project-logo2.png',
    logoStyle: {
      backgroundColor: '#60f5a1',
      background:
        'linear-gradient(0deg, #60F5A150, #60F5A150), linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(208, 213, 221, 0.8) 100%)',
      border: '0.2px solid rgba(208, 213, 221, 1)',
      boxShadow: '0px 0px 60px 0px rgba(35, 131, 96, 0.3)',
    },
    spotlight: '/assets/spotlight3.png',
    tags: [
      {
        id: 1,
        name: 'React.js',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'Node.js',
        path: 'assets/nodejs.png',
      },
      {
        id: 3,
        name: 'Express',
        path: '/assets/express.png',
      },
      {
        id: 4,
        name: 'Mongo DB',
        path: '/assets/mongodb.png',
      },
      {
        id: 5,
        name: 'TailwindCSS',
        path: 'assets/tailwindcss.png',
      },
    ],
  },
];

export const calculateSizes = (isSmall, isMobile, isTablet) => {
  return {
    deskScale: isSmall ? 0.05 : isMobile ? 0.06 : 0.065,
    deskPosition: isMobile ? [0.5, -4.5, 0] : [0.25, -5.5, 0],
    cubePosition: isSmall ? [4, -5, 0] : isMobile ? [5, -5, 0] : isTablet ? [5, -5, 0] : [9, -5.5, 0],
    reactLogoPosition: isSmall ? [3, 4, 0] : isMobile ? [5, 4, 0] : isTablet ? [5, 4, 0] : [12, 3, 0],
    ringPosition: isSmall ? [-5, 7, 0] : isMobile ? [-10, 10, 0] : isTablet ? [-12, 10, 0] : [-24, 10, 0],
    targetPosition: isSmall ? [-5, -10, -10] : isMobile ? [-9, -10, -10] : isTablet ? [-11, -7, -10] : [-13, -13, -10],
  };
};

export const workExperiences = [
  {
    id: 1,
    name: 'A2Z IT Hub',
    pos: 'Full Stack Engineer',
    duration: 'July 2023 | Present',
    title: "Every day at A2Z IT HUB, I get to do what drives me — build things that live on the web. As a Full Stack Engineer, I’m involved in every layer of the application.",
    icon: '/assets/framer.svg',
    animation: 'victory',
  },
  {
    id: 2,
    name: 'A2Z IT Hub',
    pos: 'Full Stack Developer Intern',
    duration: 'Jan 2023 | July 2023',
    title: "A2Z IT Hub was my hands-on training ground in full stack development. I collaborated with team members to build responsive web apps using React.js and Node.js, while managing data flow with MongoDB and Express. It was a practical dive into real-world development.",
    icon: '/assets/figma.svg',
    animation: 'clapping',
  }
];
