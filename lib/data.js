import FacebookIcon from "@mui/icons-material/Facebook";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import TelegramIcon from "@mui/icons-material/Telegram";

export const navLinks = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
];

export const experiencesData = [
  // {
  //   companyName: "YOLO Digital Marketing",
  //   positionName: "Junior Web Developer",
  //   location: "Yangon,Myanmar",
  //   responsibilities:
  //     "Maintain & Develop Web App with Laravel.Built & Customized portfolio websites of clients. clients Deploy web application on web hosting.Collaborated with team to troubleshoot and fix bugs",
  //   duration: "April - August 2023",
  //   projectNames: ["Shwe Yoke Lay Express", "Point Of Sale","Portfolio Of Clients"]
  // },
  {
    companyName: "ACE Data System ",
    positionName: "Junior Software Engineer",
    location: "Yangon,Myanmar",
    responsibilities:
      "Develop Banking web application with C# Dotnet . Develop API and integration with frontend and backend. Deploy application on microsoft window server .Handling errors and issues of report from functional team nctional team . Collaborated and communicated with team",
    duration: "January - April 2024",
    projectNames: ["FPB Bank ", "SME Development Bank"]
  },
];

//skills
export const frontendSkills = [
  {
    name: "HTML 5",
    image : "/images/skills/svg/html.svg",
    value: 90,
  },
  {
    name: "CSS 3",
    image : "/images/skills/svg/css.svg",
    value: 80,
  },
  {
    name: "SASS ",
    image : "/images/skills/svg/sass.svg",
    value: 65,
  },
  {
    name: "JavaScript",
    image : "/images/skills/svg/javascript.svg",
    value: 75,
  },
  {
    name: "Bootstrap 5",
    image : "/images/skills/svg/bootstrap.svg",
    value: 90,
  },
  {
    name: "Tailwind Css",
    image : "/images/skills/svg/tailwind.svg",
    value: 70,
  },
  {
    name: "React Js",
    image : "/images/skills/svg/react.svg",
    value: 75,
  },
  {
    name: "Vue Js",
    image : "/images/skills/svg/vue.svg",
    value: 80,
  },
  {
    name: "Material UI",
    image : "/images/skills/svg/material_ui.svg",
    value: 70,
  },
  {
    name: "Redux & Redux Toolkit",
    image : "/images/skills/svg/redux.svg",
    value: 70,
  },
  {
    name: "Next Js",
    image : "/images/skills/svg/next_js.svg",
    value: 65,
  },
];

export const backendSkills = [
  {
    name: "PHP",
    image : "/images/skills/svg/php.svg",
    value: 70,
  },
  {
    name: "Laravel",
    image : "/images/skills/svg/laravel.svg",
    value: 85,
  },
  {
    name: "Java",
    image : "/images/skills/svg/java.svg",
    value: 70,
  },
  {
    name: "Spring Boot",
    image : "/images/skills/svg/springboot.svg",
    value: 70,
  },
  {
    name: "C# DotNet",
    image : "/images/skills/svg/dotnet.svg",
    value: 70,
  },
]

export const useTools = [
  {
    name: "MySQL",
    image : "/images/skills/svg/mysql.svg",
    value: 80,
  },
  {
    name: "Microsoft SQL",
    image : "/images/skills/svg/microsoft_sql_server.svg",
    value: 80,
  },
  {
    name: "Git",
    image : "/images/skills/svg/git.svg",
    value: 70,
  },
  {
    name: "GitHub ",
    image : "/images/skills/svg/github.svg",
    value: 85,
  },
  {
    name: "GitLab ",
    image : "/images/skills/svg/gitlab.svg",
    value: 85,
  },
  {
    name: "Linux",
    image : "/images/skills/svg/linux.svg",
    value: 55,
  },
]

//social links 
export const socialLinks = [
  {
    id : 1,
    name: "Linkedin",
    color:  "info",
    icon: LinkedInIcon,
    link: "https://www.linkedin.com/in/aye-min-aung-82886823a/",
  },
  {
    id : 2,
    name: "Facebook",
    color:  "primary",
    icon: FacebookIcon,
    link: "https://www.facebook.com/ama.yasuo",
  },
  {
    id : 3,
    name: "Github",
    color:  null,
    icon: GitHubIcon,
    link: "https://github.com/ayeminaung010",
  },
  // {
  //   id : 4,
  //   name: "Mail",
  //   color:  "primary",
  //   icon: MailOutlineIcon,
  //   link: "mailto:ayeminaung.mf@gmail.com",
  // },
  {
    id :4,
    name: "Telegram",
    color:  "info",
    icon: TelegramIcon,
    link: "https://t.me/yasuo_blah",
  },
];


//project datas 
const githubDemoLink = "https://github.com/ayeminaung010";
export const projects = [
  {
    id: 1,
    title: "Cart Management System With React Js",
    description: "This project was created when i start learning react js and praticing state management with redux / redux toolkit.. ",
    image:"/images/projects/react_cart_manage.png",
    tech_stack: ["React","API", "Tailwind","Redux"],
    demo_link: "https://dummy-porducts.vercel.app",
    github_link: `${githubDemoLink}/dummy-porducts`,
  },
  {
    id: 2,
    title: "Movie App With React Js",
    description: "That time,I really want to create a movie app and refrence design by the movie db website and api fetching form it..",
    image:"/images/projects/movie_react.png",
    tech_stack: ["React", "API", "Tailwind", "Redux"],
    demo_link: "https://movie-app-eight-blush-53.vercel.app",
    github_link: `${githubDemoLink}/movie-app`,
  },
  {
    id: 3,
    title: "Foodie API with React Js",
    description: "This project is just a small project when i did just a begginer in React Js and praticing API fetching..",
    image:"/images/projects/foodie_react.png",
    tech_stack: ["React", "API", "Tailwind","Axios"],
    demo_link: "https://foodie-react-11.netlify.app",
    github_link: `${githubDemoLink}/foodie-react`,
  },
  {
    id: 4,
    title: "A programmer Website clone template",
    description: "When i started learning Web Design, i just found a programmer page and it's website /so i tried to clone it and practicing my design skills..",
    image:"/images/projects/a_programmer.png",
    tech_stack: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    demo_link: "https://a-programer-website-clone.vercel.app/",
    github_link: `${githubDemoLink}/A-programer-website-clone`,
  },
  {
    id: 5,
    title: "Blog Website ",
    description: "This website hosted only static page. It's just a blog website and try to practice my html, css and javascript skills..",
    image:"/images/projects/blog_site.png",
    tech_stack: ["HTML", "CSS","Bootstrap","SCSS"],
    demo_link: "https://blog-site-11.netlify.app/",
    github_link: `${githubDemoLink}/blog-site`,
  },
  {
    id: 6,
    title: "Bookmark Page",
    description: "This project design gets from frontendmentor.io and i tried to practice my html, css and javascript skills..",
    image:"/images/projects/bookmark_design.png",
    tech_stack: ["HTML", "CSS", "Bootstrap","SCSS"],
    demo_link: "https://booklanding-page-11.netlify.app/",
    github_link: `${githubDemoLink}/bookmark-landing`,
  },
  {
    id: 7,
    title: "Facebook Clone",
    description: "Facebook website clone. I tried to practice my html, css ,bootstrap and javascript skills..",
    image:"/images/projects/facebook_clone.png",
    tech_stack: ["HTML", "CSS", "Bootstrap","SCSS","JavaScript"],
    demo_link: "https://facebook-clone-12.netlify.app/",
    github_link: `${githubDemoLink}/facebook-ui`,
  },
  {
    id: 8,
    title: "Foodie Page",
    description: "This project's design and resources from youtube and i tried to practice my html, css, bootstrap and javascript skills..",
    image:"/images/projects/foodie.png",
    tech_stack: ["HTML","CSS", "Bootstrap","SCSS","JavaScript"],
    demo_link: "https://foodie-111.netlify.app/",
    github_link: `${githubDemoLink}/foodie-frontend`,
  },
  {
    id: 9,
    title: "Frontend Mentor Challenge",
    description: "This project design gets from frontendmentor.io and i tried to practice my html, css and bootstrap skills..",
    image:"/images/projects/frontend_mentor1.png",
    tech_stack: ["HTML","CSS", "Bootstrap","SCSS"],
    demo_link: "https://frontend-static-11.netlify.app/",
    github_link: `${githubDemoLink}/frontend-mentor-mini-pj`,
  },
  {
    id: 10,
    title: "Sushi Restaurant",
    description: "This project's design and resources from youtube and i tried to practice my html, css, bootstrap and javascript skills..",
    image:"/images/projects/sushi.png",
    tech_stack: ["HTML","CSS","JavaScript","Bootstrap","SCSS"],
    demo_link: "https://sushi-11.netlify.app/",
    github_link: `${githubDemoLink}/sushi`,
  },
  {
    id: 11,
    title: "Travel Website",
    description: "This project's design and resources from youtube and i tried to practice my html, css, Tailwind Css and javascript skills..",
    image:"/images/projects/travel_site.png",
    tech_stack: ["HTML","CSS","JavaScript","Tailwind"],
    demo_link: "https://travel-landing-tau.vercel.app",
    github_link: `${githubDemoLink}/travel-landing`,
  },
  {
    id: 12,
    title: "Guess My Number Game",
    description: "I was created some interesting games just like guessing numbers between 1 to 20. I tried to practice my programming logic and  javascript skills..",
    image:"/images/projects/guess_my_number.png",
    tech_stack: ["HTML","CSS","JavaScript"],
    demo_link: "https://guess-my-number-11.netlify.app",
    github_link:  `${githubDemoLink}/Guess-my-number-mini-game`,
  },
  {
    id: 13,
    title: "Google Clone with Next Js",
    description: "I was found this google searching api and just try to practice my next js skills..",
    image:"/images/projects/google_clone.png",
    tech_stack: ["Next Js","API","Tailwind"],
    demo_link: "https://google-clone-three-sigma.vercel.app",
    github_link: `${githubDemoLink}/google-clone`,
  },
  {
    id: 14,
    title: "Live Chat Room",
    description: "This project was created with firebase realtime database and practice my Vue Js composition api.",
    image:"/images/projects/live_chat.png",
    tech_stack: ["Vue Js","Firebase","Vue Router"],
    demo_link: "https://live-chat-alpha.vercel.app/",
    github_link: `${githubDemoLink}/live-chat`,
  },
]

export const backendProjects = [
  {
    id: 1,
    title: "Point Of Sale (Online Shopping)",
    description: "This is just normal online shopping proccess and i was also collaborated with Team JWD students",
    image:"/images/projects/backend/POS_frontend.png",
    tech_stack: ["PHP","Laravel","MySQL","Cloudinary","Java","SpringBoot","PayPal"],
    demo_link: null,
    github_link: `${githubDemoLink}/POS_spring_boot`,
    images: ['/images/projects/backend/POS_frontend.png','/images/projects/backend/POS_backend.png'],
    modules: ["admin","user"],
    showDetail: true,
    features: {
      admin : [
        'Can Login/Logout of the system',
        'Admin can manage users in the system',
        'Can manage product,category,sub-category and brand.',
        'Can check user’s orders and payments',
        'Can view dashboard /contact messages',
        'Admin has full control and can manage all functions of the system'
      ],
      user : [
        'Can create account ,Login and Logout',
        'Forgot Password  / Account Profile Manage',
        'Can see product details and prices',
        'Can search with keywords products / filter with categories',
        'Can also buy products',
        'Can make payments online and choose payment methods',
        'Can view history of Order and Payments',
        'Can print order summary of successful orders',
      ]
    }
  },
  {
    id: 2,
    title: "Hotel Management System",
    description: "This project is hotel managemet system .Admin can manage the bookings and staffs and can control the all system..",
    image:"/images/projects/backend/hotel_manage_frontend.png",
    tech_stack: ["PHP","Laravel","MySQL","Cloudindary"],
    demo_link: null,
    github_link: `${githubDemoLink}/hotel_management`,
    images: ["/images/projects/backend/hotel_manage_frontend.png","/images/projects/backend/hotel_backend.png"],
    modules: ["admin","user"],
    showDetail: true,
    features: {
      admin : [
        'Provide sorting and searching functionality',
        'Notification system alerts admins when a user books a room',
        'Dashboard to manage hotel reservation system',
        'Allow admins to manage rooms and types of rooms',
        'Enable admins to manage employees',
        'Manage online bookings',
        'Implement a Recycle Bin for the reservation system',
        'Manage contact messages',
        'Allow admins to reply to contact messages by sending an email',
        'Allow admins to check reply status',
        'Provide settings for the admin, including profile management and password change',
        'Enable admins to turn notification sound (on /off )'
      ],
      user : [
        'Allow guests to view types of rooms available',
        'Middleware prompts user to register when they click on "book now"',
        'Contact page to connect with admin teams',
        'Provide login and registration functionality for authentication',
        'Allow users to recover forgotten passwords by sending an OTP mail',
        'Allow users to book rooms',
        'Send confirmation mail to users after a successful booking',
        'Allow users to manage their profile (CRUD)',
        'Allow users to change their account password'
      ]
    }
  },

]