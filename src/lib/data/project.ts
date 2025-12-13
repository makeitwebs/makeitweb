import { IProject } from "../../types/";

export const projects: IProject[] = [
  {
    id: "p1",
    title: "Project InnovaTE",
    summary: "Web Development",
    image: "/images/project-1.jpg", 
    tags: ["Technology", "React.js", "Node.js", "Medium (3-6 months)"],
    stats: ["150% ROI Increase", "Reduced Latency by 50%"],
  },
  {
    id: "p2",
    title: "ConnectApp",
    summary: "App Development",
    image: "/images/project-2.jpg",
    tags: ["Healthcare", "MongoDB", "Large (6+ months)"],
    stats: ["200K+ Active Users", "90% User Satisfaction"],
  },
  {
    id: "p3",
    title: "Aura Branding",
    summary: "UI/UX & Branding",
    image: "/images/project-3.jpg",
    tags: ["Marketing", "Small (1-3 months)"],
    stats: ["45% Brand Recognition", "Award-Winning Design"],
  },
  {
    id: "p4",
    title: "QuantumLeap AI",
    summary: "Bot Development",
    image: "/images/project-4.jpg",
    tags: ["Finance", "Python/Django", "Medium (3-6 months)"],
    stats: ["60% Support Automation", "20% Lead Conversion"],
  },
  {
    id: "p5",
    title: "E-Commerce Platform",
    summary: "Web Development",
    image: "/images/project-5.jpg",
    tags: ["E-commerce", "AWS", "Large (6+ months)"],
    stats: ["200% Sales Growth", "Enhanced Security"],
  },
];

// Placeholder for the IProject type (assuming it's in '../../types/')
// You should ensure this matches your actual type definition.
/*
export interface IProject {
    id: string;
    title: string;
    summary: string;
    image: string;
    tags: string[];
    stats: string[]; // Added stats for the card component
}
*/

export async function fetchProjects() {
  // you can swap this with DB fetching
  // Simulate a network delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  return projects;
}
