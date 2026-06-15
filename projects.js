// Project data to be rendered dynamically in the portfolio
const projects = [
  {
    id: 1,
    title: "Teza Delivery Tracker App",
    category: "mobile",
    description: "A cross-platform mobile application for real-time delivery tracking, navigation optimization, and instant alerts. Built with a highly responsive, modern UI design.",
    technologies: ["Flutter", "Dart", "Google Maps API", "Firebase", "Push Notifications"],
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
    github: "#",
    live: "#"
  },
  {
    id: 2,
    title: "Teza Admin Control Center",
    category: "webapp",
    description: "A comprehensive enterprise dashboard managing courier distribution, analytics reports, and system telemetry. Features dense interactive data grids and real-time graphs.",
    technologies: ["React", "Node.js", "Express", "Chart.js", "WebSockets"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    github: "#",
    live: "#"
  },
  {
    id: 3,
    title: "Interactive Developer Portfolio",
    category: "web",
    description: "A high-performance static website demonstrating a professional development portfolio. Utilizes state-of-the-art glassmorphism design, smooth scrolling, and dynamic rendering.",
    technologies: ["HTML5", "CSS3", "Vanilla JS", "GitHub Pages"],
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
    github: "https://github.com/Davisdavy/developer-portfolio",
    live: "#"
  }
];

// Skills data categorized by expertise
const skills = {
  mobile: [
    { name: "Flutter", icon: "fab fa-flutter" },
    { name: "Dart", icon: "fas fa-code" },
    { name: "React Native", icon: "fab fa-react" },
    { name: "Android/iOS Integration", icon: "fas fa-mobile-alt" },
    { name: "State Management (Bloc/Riverpod)", icon: "fas fa-project-diagram" }
  ],
  web: [
    { name: "HTML5 / CSS3", icon: "fab fa-html5" },
    { name: "JavaScript (ES6+)", icon: "fab fa-js-square" },
    { name: "Responsive Design", icon: "fas fa-laptop" },
    { name: "CSS Flexbox & Grid", icon: "fas fa-th-large" },
    { name: "SEO Optimization", icon: "fas fa-search" }
  ],
  webapp: [
    { name: "React.js / Next.js", icon: "fab fa-react" },
    { name: "TypeScript", icon: "fas fa-file-code" },
    { name: "RESTful API Integration", icon: "fas fa-link" },
    { name: "Node.js / Express", icon: "fab fa-node-js" },
    { name: "Database Systems (MongoDB/SQL)", icon: "fas fa-database" }
  ],
  tools: [
    { name: "Git & GitHub", icon: "fab fa-github" },
    { name: "GitHub Pages & Actions", icon: "fas fa-rocket" },
    { name: "Firebase Suite", icon: "fas fa-fire" },
    { name: "VS Code / Android Studio", icon: "fas fa-laptop-code" },
    { name: "UI/UX Prototyping (Figma)", icon: "fab fa-figma" }
  ]
};
