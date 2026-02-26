import { ProfileData } from './types';

export const RESUME_DATA: ProfileData = {
  name: "Yassine El Khantour",
  title: "Etudiant ingénieur en informatique et réseaux",
  objective: "Looking for a two months summer internship (PFA) starting july 1st",
  location: "Lotissement Sala al jadida, Villa N°300, Rue TICHKA, Salé, Maroc",
  phone: "+212 621-839926",
  email: "elkhantouryassine@gmail.com",
  socials: [
    {
      platform: "LinkedIn",
      url: "https://www.linkedin.com/in/yassine-el-khantour-7b250337b/", 
      icon: "fab fa-linkedin",
      text: "Yassine El Khantour"
    },
    {
      platform: "Email",
      url: "mailto:elkhantouryassine@gmail.com",
      icon: "fas fa-envelope",
      text: "elkhantouryassine@gmail.com"
    }
  ],
  education: [
    {
      degree: " Computer Science and Networks Engineering Program",
      school: "École marocaine des sciences de l’ingénieur (EMSI), Rabat",
      period: "2024 - Present",
      description: "Engineering Cycle"
    },
    {
      degree: "Preparatory cycle",
      school: "École marocaine des sciences de l’ingénieur (EMSI), Rabat",
      period: "2022 - 2024",
    },
    {
      degree: "Baccalauréat sciences physique/chimie",
      school: "Institut Adam, Sala al jadida",
      period: "2021 - 2022",
    }
  ],
  certifications: [
    { title: "React Basics", provider: "Meta", date: "Novembre 2025" },
    { title: "Introduction à la programmation Orientée Objet (en C++)", provider: "EPFL", date: "Decembre 2024" },
    { title: "Foundations of User Experience (UX) Design", provider: "Google", date: "Novembre 2024" },
    { title: "The Unix Workbench", provider: "The Johns Hopkins University", date: "Novembre 2024" },
    { title: "Interactivity with JavaScript", provider: "University of Michigan", date: "Octobre 2024" },
    { title: "EF SET English Certificate (C1 Advanced)", provider: "EF SET", date: "Juillet 2024" },
    { title: "Javascript Application Programming", provider: "Alison", date: "Juillet 2024" },
    { title: "Design Thinking for beginners", provider: "Simplilearn", date: "Juillet 2024" },
    { title: "Python for Data Structure, AI and Development", provider: "Coursera", date: "Mars 2025" },
    { title: "Recherche scientifique", provider: "Coursera", date: "Mars 2025" },
    { title: "Software Engineering: Software Design and Project Management", provider: "Coursera", date: "Mars 2025" }
  ],

  experience: [
  {
    position: " Full Stack Developer (Internship)",
    company: "Ministry of Health and Social protection",
    period: "July 2025 – August 2025",
    description:
      "Development of an e-commerce app for pharmaceutical products online",
      backend: " Django for back_end",
      frontend : "Bootstrap and JavaScript for the frontend",
      database: "SQLite as database"
  },
  
],

  skills: [
    {
      category: "Programming Languages",
      skills: ["C", "C++", "JavaScript", "TypeScript", "PHP", "Laravel", "Visual Basic", "PL/SQL", "Python", "Java","C#"]
    },
   
    {
      category: "Web Development",
      skills: ["HTML", "CSS", "Node.js", "React.js", "Django", "Java Swing","DOT_NET"]
    },
    {
      category: "Operating Systems",
      skills: ["Linux", "Windows"]
    },
     {
      category: "Libraries",
      skills: ["Pandas", "Numpy", "matplotlib", "Sklearn"]
    },
    {
      category: "Design Methods",
      skills: ["Merise", "UML"]
    },
    {
      category: "Databases",
      skills: ["MySQL", "Oracle","MongoDB(NoSQL)","SQLite","Neo4j","Hbase","Cassandra"]
    }
  ],
  languages: [
    { language: "Anglais", level: "Courant (C1)" },
    { language: "Français", level: "Courant" },
    { language: "Arabe", level: "Courant" }
  ],
  interests: []
};