import HeroImage from "/assets/hero-img.webp";

const Image = {
  HeroImage,
};

export default Image;

import Tools1 from "/assets/tools/vscode.png";
import Tools2 from "/assets/tools/reactjs.png";
import Tools3 from "/assets/tools/nextjs.png";
import Tools4 from "/assets/tools/tailwind.png";
import Tools5 from "/assets/tools/python.png";
import Tools6 from "/assets/tools/js.png";
import Tools7 from "/assets/tools/nodejs.png";
import Tools8 from "/assets/tools/github.png";
import Tools9 from "/assets/tools/mongodb.png";
import Tools10 from "/assets/tools/mui.png";
import Tools11 from "/assets/tools/figma.png";
import Tools12 from "/assets/tools/postman.png";
import Tools13 from "/assets/tools/firebase.png";
import Tools14 from "/assets/tools/html.png";
import Tools15 from "/assets/tools/css.png";
import Tools16 from "/assets/tools/ts.png";
import Tools17 from "/assets/tools/php.png";
import Tools18 from "/assets/tools/vite.png";
import Tools19 from "/assets/tools/mysql.png";
import Tools20 from "/assets/tools/vercel.png";
import Tools21 from "/assets/tools/razorpay.png";
import Tools22 from "/assets/tools/git.png";
import Tools23 from "/assets/tools/express.png";


export const listTools = [
  {
    id: 1,
    gambar: Tools1,
    nama: "Visual Studio Code",
    ket: "Code Editor",
    dad: "100",
  },
  {
    id: 2,
    gambar: Tools2,
    nama: "React JS",
    ket: "Framework",
    dad: "200",
  },
  {
    id: 3,
    gambar: Tools3,
    nama: "Next JS",
    ket: "Framework",
    dad: "300",
  },
  {
    id: 4,
    gambar: Tools4,
    nama: "Tailwind CSS",
    ket: "Framework",
    dad: "400",
  },
  {
    id: 5,
    gambar: Tools6,
    nama: "Javascript",
    ket: "Language",
    dad: "600",
  },
  {
    id: 6,
    gambar: Tools7,
    nama: "Node JS",
    ket: "Javascript Runtime",
    dad: "700",
  },
  {
    id: 7,
    gambar: Tools8,
    nama: "Github",
    ket: "Repository",
    dad: "800",
  },
  {
    id: 8,
    gambar: Tools11,
    nama: "Figma",
    ket: "Design App",
    dad: "1100",
  },
  {
    id: 9,
    gambar: Tools13,
    nama: "Firebase",
    ket: "Framework",
    dad: "1300",
  },
  {
    id: 10,
    gambar: Tools14,
    nama: "HTML",
    ket: "Language",
    dad: "1400",
  },
  {
    id: 11,
    gambar: Tools15,
    nama: "CSS",
    ket: "Language",
    dad: "1500",
  },
  {
    id: 12,
    gambar: Tools16,
    nama: "TypeScript",
    ket: "Language",
    dad: "1600",
  },
  {
    id: 13,
    gambar: Tools17,
    nama: "PHP",
    ket: "Language",
    dad: "1700",
  },
  {
    id: 14,
    gambar: Tools18,
    nama: "Vite",
    ket: "Framework",
    dad: "1800",
  },
  {
    id: 15,
    gambar: Tools19,
    nama: "MySql",
    ket: "Database",
    dad: "1900",
  },
  {
    id: 16,
    gambar: Tools5,
    nama: "Python",
    ket: "Language",
    dad: "1600",
  },
  {
    id: 17,
    gambar: Tools9,
    nama: "MongoDB",
    ket: "Database",
    dad: "1700",
  },
  {
    id: 18,
    gambar: Tools10,
    nama: "Material UI",
    ket: "Component Library",
    dad: "1800",
  },
  {
    id: 19,
    gambar: Tools12,
    nama: "Postman",
    ket: "API Testing Tool",
    dad: "1900",
  },
  {
    id: 20,
    gambar: Tools20,
    nama: "Vercel",
    ket: "Deployment Platform",
    dad: "2000",
  },
  {
    id: 21,
    gambar: Tools21,
    nama: "Razorpay",
    ket: "Payment Gateway",
    dad: "2100",
  },
  {
    id: 22,
    gambar: Tools22,
    nama: "Git",
    ket: "Version Control System",
    dad: "2200",
  },
  {
    id: 23,
    gambar: Tools23,
    nama: "Express",
    ket: "Node.js Framework",
    dad: "2300",
  },
];

// import Proyek1 from "/assets/proyek/proyek1.jpg";
import Portfolio from "/assets/proyek/Portfolio.jpeg";
import NaazPlywood from "/assets/proyek/NaazPlywood.jpeg";
import ranklov from "/assets/proyek/ranklov.jpeg";
import demo from "/assets/proyek/demoproject.jpeg";
import github from "/assets/proyek/github.jpg";

export const listProyek = [
  {
    id: 1,
    image: ranklov,
    title: "RankLov - Paid Ranking & Sponsored Listing Platform",
    subtitle: "Full-stack real-time dynamic ad placement and ranking platform...",
    fullDescription:"A full-stack web application built with TypeScript, React, Vite, and Firebase Firestore that allows users to securely purchase and manage sponsored featured listings with integrated Razorpay payment gateway workflows.",
    borderColor: "#10B981",
    gradient: "linear-gradient(180deg, #10B981, #000)",
    url: "https://ranklov.com/",
    dad: "100",
  },
  {
    id: 2,
    image: NaazPlywood,
    title: "Naaz - Plywood E-Commerce",
    subtitle: "Full-stack eCommerce & factory order management system...",
    fullDescription: "A full-stack eCommerce and factory order management application built with React, Node.js, Express, and MongoDB featuring responsive Tailwind CSS interfaces.",
    borderColor: "#3B82F6",
    gradient: "linear-gradient(145deg, #3B82F6, #000)",
    url: "https://github.com/arshiyanansari0407-hash/Plywood-Fullstack",
    dad: "200",
  },
  {
    id: 3,
    image: Portfolio,
    title: "Personal Web Portfolio",
    subtitle: "An interactive web portfolio showcasing my professional journey...",
    fullDescription:"An interactive web portfolio showcasing my professional journey, skills, and projects. Designed with a clean yet modern aesthetic, the portfolio highlights my technical expertise in web development, software engineering, and IoT. The site also serves as a central hub for potential employers and collaborators to explore my works, reflecting both my creativity and technical precision.",
    borderColor: "#10B981",
    gradient: "linear-gradient(180deg, #10B981, #000)",
    url: "https://github.com/arshiyanansari0407-hash/Portofolio",
    dad: "300",
  },
  {
    id: 4,
    image: demo,
    title: "Student Marks Index",
    subtitle: "A web-based student marks management and academic performance tracking system...",
    fullDescription:"Student Marks Index is a web-based application designed to manage student records, maintain subject-wise marks, calculate total scores and grades, and review academic performance through an organized dashboard.",
    borderColor: "#7C3AED",
    gradient: "linear-gradient(145deg, #7C3AED, #3B82F6, #000)",
    url: "https://github.com/arshiyanansari0407-hash/demo-project",
    dad: "400",
  },
    {
    id: 6,
    image: github,
    title: "Developer Portfolio",
    subtitle: "Full-stack MERN & Python AI developer portfolio showcasing my projects...",
    fullDescription:"A personal portfolio built with the Python, showcasing my projects, skills and GitHub profile for web and mobile platforms.",
    borderColor: "#39D353",
    gradient: "linear-gradient(145deg, #39D353, #000)",
    url: "https://github.com/arshiyanansari0407-hash",
    dad: "500",
  },
  // {
  //   id: 6,
  //   image: Proyek6,
  //   title: "Coffee Shop Website",
  //   subtitle: "A fully functional website designed for a coffee shop, enabling...",
  //   fullDescription:"A fully functional website designed for a coffee shop, enabling customers to explore the menu, learn about the shop’s story, and place orders online. The project focused on creating an attractive and modern interface, integrating responsive design for mobile and desktop, and ensuring smooth navigation for users. This website not only improved customer experience but also supported the coffee shop’s digital presence and business growth.",
  //   borderColor: "#10B981",
  //   gradient: "linear-gradient(180deg, #10B981, #000)",
  //   url: "https://github.com/rissss21",
  //   dad: "600",
  // },
];
