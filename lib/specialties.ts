import { services } from "./content";

const specialties = [
  {
    parent: "ai-film-production", slug: "ai-video-production", name: "Professional AI video production",
    title: "Campaign films in every format.",
    description: "Plan a family of product videos, language versions and social cutdowns around one approved master. The production brief defines what stays consistent across versions and what each audience needs to see.",
    capabilities: ["AI-generated films and commercials", "AI-generated characters and virtual presenters", "Multilingual content and localisation", "Digital advertising and social media content"],
    stages: ["Map audiences and channels", "Approve the master storyboard", "Test one variant", "Localise the edit", "Check each delivery format"],
  },
  {
    parent: "ai-film-production", slug: "film-production", name: "Corporate film production",
    title: "The story on location.",
    description: "Corporate films, interviews and product demonstrations give audiences a direct view of a business. Bring us the people, locations and product details that the camera needs to capture.",
    capabilities: ["Corporate and brand films", "Product launch and demonstration films", "Enterprise case study films", "Cinematic 3D animation and CGI", "Visual effects and post-production"],
    outro: "From concept and screenplay to the final cinematic frame, we manage the entire filmmaking process.",
    stages: ["Research the story", "Plan interviews and locations", "Storyboard the shoot", "Capture picture and sound", "Edit and master"],
  },
  {
    parent: "experience-centers", slug: "innovation-centers", name: "Turnkey innovation & technology centres",
    title: "A place to test an idea.",
    description: "An innovation centre makes working technology accessible to clients and engineering teams. Build the visit around a demonstration, the questions it prompts and a space to try the next idea together.",
    capabilities: ["Innovation and technology centres", "Executive briefing centres", "Hands-on demonstration stations", "Flexible layouts for changing exhibits", "Presenter controls and operating guides"],
    stages: ["Concept", "Content", "Technology", "Design", "Build"],
    proofTitle: "Lead case study", proof: ["wipro-silicon-valley-innovation-centre", "tata-elxsi-experiences", "baxter-experiences"],
  },
  {
    parent: "experience-centers", slug: "exhibition-experiences", name: "Interactive exhibition experiences",
    title: "From the aisle to a conversation.",
    description: "A pavilion has seconds to attract a visitor and a few minutes to explain a product. We bring spatial design, media, interactive software and on-site integration into the same exhibition brief.",
    capabilities: ["Interactive exhibition pavilions", "Interactive touch walls and tables", "Holographic and anamorphic displays", "Life-sized product replicas"],
    proofTitle: "Lead case study", proof: ["multiple-gitex", "alfanar-middle-east-electricity", "informa-arab-health"],
    stages: ["Map the floor and audience", "Design the visitor route", "Prototype the interaction", "Rehearse off site", "Install and commission"],
  },
  {
    parent: "interactive-applications", slug: "simulators", name: "Custom-built simulators",
    title: "Let the visitor take the controls.",
    description: "A simulator gives someone a task to try, a control to operate and feedback they can understand. Define the experience around a specific learning or demonstration objective.",
    capabilities: ["Interactive product demonstrations", "Physical controls and digital feedback", "Real-time visual environments", "Facilitated learning experiences"],
    stages: ["Define the task", "Map inputs to responses", "Build a working prototype", "Test with participants", "Tune and integrate"],
  },
  {
    parent: "ai-film-production", slug: "film-restoration", name: "Film digitisation & restoration",
    title: "A working future for archive film.",
    description: "Morph’s specialist film work includes digitisation and restoration. An archive brief begins with the source material, its condition and how the restored film will be used.",
    capabilities: ["Archive assessment", "Digitisation planning", "Restoration briefs", "Preservation and viewing copies"],
    stages: ["Inventory the material", "Assess its condition", "Agree a sample", "Review the transfer", "Deliver the agreed masters"],
  },
];

export const servicePages = [
  ...services.map(s => ({ ...s, parent: s.slug })),
  ...specialties.map(s => ({ ...services.find(p => p.slug === s.parent)!, ...s })),
];
