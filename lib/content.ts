import additionalGuides from "./guides.json";
import archive from "./projects.json";

export const projects = archive;
// Positioning lines from the wireframe's case study list.
export const positioning: Record<string, string> = {
  "wipro-silicon-valley-innovation-centre": "Global enterprise innovation centre",
  "wipro-brand-experience-centre": "Corporate brand experience centre",
  "baxter-experiences": "Healthcare experience centre",
  "tata-elxsi-experiences": "Technology experience centre",
  "business-sweden-space-experiences": "International experiential installation",
  "bangalore-airport-dynamic": "Interactive passenger engagement",
  "astrazeneca-virtual-reality": "Healthcare virtual reality experience",
  "herbalife-interactive-cycling-experience": "Interactive gamified brand experience",
  "multiple-gitex": "Technology-enabled exhibition experiences",
};
export type Project = (typeof archive)[number];
export const services = [
  {
    slug: "ai-film-production",
    name: "Films & AI Filmmaking",
    line: "Traditional, generative AI and hybrid filmmaking",
    related: ["experience-centers", "interactive-applications"],
    short: "Films & AI",
    intro: [
      "We are a professional film production and generative AI filmmaking studio combining cinematic storytelling with advanced production technologies.",
      "Our filmmakers, creative directors, designers and AI artists bring together traditional live-action production, computer-generated imagery and generative AI to create compelling visual content for global audiences.",
    ],
    reading: ["ai-or-live-action", "from-storyboard-to-film"],
    title: "Powered by AI. Directed by filmmakers.",
    description:
      "A professional film production and generative AI filmmaking studio. Our filmmakers, creative directors and AI artists take brand films and commercials from screenplay to the final cinematic frame. A fully AI-generated film builds its images through generation. A hybrid production combines generated sequences with filmed performances, product footage or CGI.",
    image: "work-20",
    capabilities: [
      "AI-generated films and commercials",
      "Hybrid AI and live-action films",
      "Corporate and brand films",
      "Product launch and demonstration films",
      "Enterprise case study films",
      "Cinematic 3D animation and CGI",
      "AI-generated characters and virtual presenters",
      "Multilingual content and localisation",
      "Digital advertising and social media content",
      "Visual effects and post-production",
    ],
    outro:
      "From concept and screenplay to the final cinematic frame, we manage the entire filmmaking process. Powered by AI. Directed by filmmakers.",
    stages: [
      "Creative brief",
      "Script and storyboard",
      "Visual development",
      "Production",
      "Edit and finish",
    ],
  },
  {
    slug: "experience-centers",
    name: "Experience Centres",
    line: "Design, technology, content and turnkey execution",
    related: ["immersive-experiences", "interactive-applications"],
    short: "Experience Centres",
    intro: [
      "Morph designs and builds turnkey experience centres that transform complex business capabilities into compelling, interactive and memorable customer journeys.",
      "We bring strategy, storytelling, spatial design, software development, audiovisual engineering, fabrication and installation together under one roof.",
    ],
    proofTitle: "Centres we’ve built",
    proof: ["wipro-silicon-valley-innovation-centre", "wipro-brand-experience-centre", "baxter-experiences", "tata-elxsi-experiences"],
    reading: ["experience-centre-cost-india", "ai-powered-experience-centre"],
    title: "We engineer experiences.",
    description:
      "Morph designs and builds turnkey experience centres that turn complex business capabilities into interactive customer journeys. Visitor strategy, spatial design, software, audiovisual engineering, fabrication and installation come together in one operating brief.",
    image: "lab",
    capabilities: [
      "Corporate experience centres",
      "Customer experience centres",
      "Executive briefing centres",
      "Innovation and technology centres",
      "Product demonstration centres",
      "AI-powered experience centres",
      "Digital museums and visitor centres",
      "Interactive brand spaces",
      "Semiconductor and manufacturing experience centres",
      "Healthcare and pharmaceutical experience centres",
    ],
    outro:
      "From an empty space to a fully operational technology-enabled environment, we deliver end-to-end solutions. Concept. Content. Technology. Design. Build.",
    stages: ["Concept", "Content", "Technology", "Design", "Build"],
  },
  {
    slug: "immersive-experiences",
    name: "Immersive & Spatial Experiences",
    line: "Interactive environments, simulations and extended reality",
    related: ["experience-centers", "interactive-applications", "phygital-experiences"],
    short: "Immersive",
    intro: [
      "We create immersive environments that blur the boundaries between the physical and digital worlds.",
      "Combining real-time content, interactive technologies and spatial storytelling, we enable audiences to experience products, places and possibilities in entirely new ways.",
    ],
    proof: ["astrazeneca-virtual-reality", "bangalore-airport-dynamic"],
    reading: ["led-or-projection"],
    title: "Beyond the screen. Beyond the ordinary.",
    description:
      "Rooms, simulators and virtual environments that respond to the people inside them. Real-time content, interactive technology and spatial storytelling let audiences experience products, places and possibilities, not just see them.",
    image: "spatial",
    capabilities: [
      "Immersive projection rooms",
      "Interactive walls and floors",
      "360-degree immersive environments",
      "Augmented, virtual and mixed reality",
      "Projection mapping",
      "Anamorphic 3D content",
      "Holographic display experiences",
      "Digital twins and virtual environments",
      "Custom-built simulators",
      "Gesture and voice-controlled experiences",
      "Interactive LED installations",
    ],
    outro:
      "We integrate the right technologies to create experiences that are not just seen, but felt.",
    stages: [
      "Experience concept",
      "Spatial prototype",
      "Content production",
      "System integration",
      "On-site testing",
    ],
  },
  {
    slug: "interactive-applications",
    name: "Digital & AI Applications",
    line: "Intelligent software and interactive solutions",
    related: ["experience-centers", "immersive-experiences"],
    short: "Digital & AI Apps",
    intro: [
      "We design and develop intelligent digital solutions that simplify communication, enhance engagement and enable new ways of interacting with information.",
    ],
    title: "Intelligence meets interaction.",
    description:
      "We design intuitive interfaces and intelligent applications that make complex information accessible, engaging and actionable: software that lets people explore a product, operate a space or find an answer at the point of need.",
    image: "work-14",
    capabilities: [
      "AI-powered interactive applications",
      "Virtual subject matter experts",
      "Conversational AI interfaces",
      "Digital sales enablement platforms",
      "Interactive product configurators",
      "Touchscreen applications",
      "Object recognition applications",
      "Gamification and interactive learning",
      "Websites and digital platforms",
      "Real-time 3D applications",
      "Custom enterprise software",
    ],
    outro:
      "We combine intuitive design with intelligent technology to make complex information accessible, engaging and actionable.",
    stages: [
      "Discovery",
      "Interaction design",
      "Prototype",
      "Development",
      "Integration and testing",
    ],
  },
  {
    slug: "phygital-experiences",
    name: "Phygital & Event Experiences",
    line: "Technology-driven exhibitions and brand engagement",
    related: ["immersive-experiences", "experience-centers", "ai-film-production"],
    short: "Phygital & Events",
    intro: [
      "We help brands stand out at exhibitions, conferences, product launches and corporate events through technology-driven experiences.",
    ],
    proof: ["multiple-gitex", "herbalife-interactive-cycling-experience", "business-sweden-space-experiences"],
    reading: ["immersive-exhibition-pavilion", "phygital-marketing"],
    title: "Physical presence. Digital possibilities.",
    description:
      "Interactive pavilions, exhibitions and brand activations for conferences and product launches, designed around what the audience sees, touches and takes away.",
    image: "entrance",
    capabilities: [
      "Interactive exhibition pavilions",
      "Technology-enabled event installations",
      "Digital product showcases",
      "Interactive touch walls and tables",
      "Holographic and anamorphic displays",
      "Gamified brand experiences",
      "AR, VR and MR activations",
      "Life-sized product replicas",
      "Custom simulation experiences",
      "AI-powered digital presenters",
    ],
    outro:
      "From a single interactive installation to an entire experiential pavilion, we design and deliver experiences that attract, engage and inspire.",
    stages: [
      "Audience brief",
      "Journey design",
      "Content and technology",
      "Fabrication",
      "On-site integration",
    ],
  },
];

const existingGuides = [
  {
    slug: "planning-an-experience-centre",
    title: "Planning an enterprise experience centre",
    topic: "Experience design",
    image: "lab",
    intro:
      "Start with the conversation your visitor should be able to have on the way out.",
    sections: [
      [
        "Write the visit first",
        "Sketch the arrival, the first demonstration, the deepest conversation and the exit. Give each stop one job. A presenter guiding three executives needs a different route from twenty guests exploring independently.",
      ],
      [
        "Prototype one stop",
        "Draw the footprint at full scale. Use a borrowed screen, a rough interface and a real presenter. Check the sightlines, reach, sound spill and time required to reset it between visits.",
      ],
      [
        "Design for handover",
        "Give the operating team a way to start, pause and recover each demonstration. Agree who owns the content and how to update it after a product changes.",
      ],
    ],
    service: "experience-centers",
  },
  {
    slug: "led-or-projection",
    title: "LED walls vs immersive projection systems",
    topic: "Emerging technologies",
    image: "light",
    intro:
      "The room, the viewing distance and the material on screen shape the choice.",
    sections: [
      [
        "Walk the room",
        "Look at the brightest time of day, the distance to the nearest visitor and any shadows cast by people moving through the space.",
      ],
      [
        "Test the actual content",
        "Play the smallest type, darkest footage and fastest movement in the programme on a sample setup. Review the result from the visitor’s position.",
      ],
      [
        "Plan the installation",
        "Compare mounting, access, power, servicing and the physical space for the equipment. Include a maintenance visit in the design discussion.",
      ],
    ],
    service: "immersive-experiences",
  },
  {
    slug: "from-storyboard-to-film",
    title: "How professional AI films are made",
    topic: "AI filmmaking",
    image: "work-20",
    intro:
      "A common visual brief gives live-action footage, animation and generated shots a shared point of view.",
    sections: [
      [
        "Choose the shot",
        "Write down the subject, action, lens language and purpose of the shot. Decide what must be photographed and what can be constructed.",
      ],
      [
        "Test continuity",
        "Assemble a short sequence before committing to production. Check motion direction, light, character consistency and transitions between techniques.",
      ],
      [
        "Finish in the edit",
        "Review pacing, colour, sound and titles together. Prepare every required aspect ratio and check text and action inside the final crop.",
      ],
    ],
    service: "ai-film-production",
  },
];
export const articles = [...existingGuides, ...additionalGuides];
// Who each article is written for, from the wireframe's insights plan.
export const audiences: Record<string, string> = {
  "experience-centre-cost-india": "CXOs and procurement",
  "ai-or-live-action": "Marketing heads",
  "from-storyboard-to-film": "Brands and agencies",
  "ai-powered-experience-centre": "Innovation heads",
  "led-or-projection": "Technology heads",
  "choose-experience-centre-agency": "Enterprise decision-makers",
  "emerging-technologies-in-centres": "CTOs",
  "ai-enterprise-storytelling": "CMOs",
  "immersive-exhibition-pavilion": "Event heads",
  "phygital-marketing": "Brand managers",
  "semiconductor-experience-centre": "Semiconductor companies",
  "immersive-pharma-marketing": "Pharma companies",
};
export const enquiry = (slug: string, project?: string) =>
  "/contact/?service=" +
  encodeURIComponent(slug) +
  (project ? "&project=" + encodeURIComponent(project) : "");

// The three top-level verticals. Existing service pages sit beneath them,
// so every service URL stays the same.
export const verticals = [
  {
    name: "Professional AI Filmmaking",
    href: "/ai-film-production/",
    image: "work-20",
    line: "Cinematic AI, hybrid and live-action films for brands and enterprises.",
    sub: [
      ["Films & AI Filmmaking", "/ai-film-production/"],
      ["AI video production", "/ai-video-production/"],
      ["Corporate film production", "/film-production/"],
      ["Film digitisation & restoration", "/film-restoration/"],
    ],
  },
  {
    name: "Turnkey Experience Centres",
    href: "/experience-centers/",
    image: "lab",
    line: "Experience centres, innovation centres, exhibitions and events, designed and built end to end.",
    sub: [
      ["Experience Centres", "/experience-centers/"],
      ["Innovation centres", "/innovation-centers/"],
      ["Phygital & Event Experiences", "/phygital-experiences/"],
      ["Interactive exhibitions", "/exhibition-experiences/"],
    ],
  },
  {
    name: "Emerging & Immersive Technologies",
    href: "/emerging-technologies/",
    image: "spatial",
    line: "Immersive environments, intelligent applications, simulators and the technologies behind them.",
    sub: [
      ["Immersive & Spatial Experiences", "/immersive-experiences/"],
      ["Digital & AI Applications", "/interactive-applications/"],
      ["Custom simulators", "/simulators/"],
      ["Technology library", "/emerging-technologies/"],
    ],
  },
] as const;
