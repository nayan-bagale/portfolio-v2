import type { CurrentlyBuilding, Project } from "./types";
/** Strip under the projects grid. Edit the text, link and date here; the component reads only this. */
export const currentlyBuilding: CurrentlyBuilding = {
  label: "Currently building",
  text: "AI tools with LLM APIs and RAG.",
  link: "",
  linkLabel: "Follow on GitHub",
  updatedLabel: "Updated",
  updatedAt: "Nov 2026",
};

export const projects: Project[] = [
  {
    name: "Skydock",
    category: "Web app",
    description: "A MacOS-style desktop that runs in your browser.",
    highlights: [
      "Drag, resize and stack windows, with a dock, menu bar and start menu",
      "8 built-in apps: Explorer, Notepad, Terminal, Camera, media players, PDF and image viewer",
      "Virtual file system: files stored flat in AWS S3, nested folder tree modeled in PostgreSQL, with storage usage in the profile menu",
      "Full stack: React and TypeScript frontend, Express API, PostgreSQL with Prisma. First deployed on AWS EC2, now on Vercel",
    ],
    stack: ["React", "TypeScript", "Express", "PostgreSQL", "Prisma", "AWS S3", "AWS EC2", "Vercel"],
    live: "https://skydock.nayanbagale.me/",
    code: "https://github.com/nayan-bagale/SkyDock",
    featured: true,
    preview: {
      // To support older iPhones, add an H.264 copy as public/skydock.mp4 and set mp4: "/skydock.mp4".
      video: { webm: "/skydock.webm", poster: "/skydock-poster.jpg" },
      alt: "Screen recording of Skydock running in the browser",
      placeholder: "GIF preview coming soon",
    },
  },
  {
    name: "Nex Ed",
    hidden: true,
    category: "Education",
    description:
      "A virtual classroom platform with real-time communication, automated attendance tracking, and analytics. It supports live video classes and resource sharing.",
    stack: ["Next.js", "PostgreSQL", "WebRTC", "Socket.IO"],
    live: "https://nex-ed-web.vercel.app/",
    code: "https://github.com/nayan-bagale/nex-ed",
  },
  {
    name: "ModernUI",
    hidden: true,
    category: "UI library",
    description:
      "A UI component library built with Next.js, Tailwind CSS, Framer Motion, and TypeScript. Developers copy and paste animated, professional components straight into their projects.",
    stack: ["Next.js", "TypeScript", "Framer Motion"],
    live: "https://modernui.nayanbagale.me/",
  },
  {
    name: "ToDo List",
    hidden: true,
    category: "Productivity",
    description:
      "A simple to do app where users add tasks, mark them complete, and delete them, with user authentication.",
    stack: ["jQuery", "Node.js", "MongoDB"],
    live: "https://todo-nayanbagale.onrender.com/",
    code: "https://github.com/nayan-bagale/ToDo",
  },
];
