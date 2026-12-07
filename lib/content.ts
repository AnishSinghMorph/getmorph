import archive from "./projects.json";

export const projects = archive;
export type Project = (typeof archive)[number];
export const services = [
  {
    slug: "ai-film-production",
    name: "Films & AI filmmaking",
    short: "Film",
    title: "Powered by AI. Directed by filmmakers.",
    description:
      "From the first storyboard to the final grade, our filmmakers combine live action, CGI and generative production.",
    image: "work-20",
    capabilities: [
      "Brand films and commercials",
      "Hybrid live action and AI",
      "3D animation and CGI",
      "Edit, sound and finishing",
    ],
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
    name: "Experience centres",
    short: "Experience centres",
    title: "An idea you can walk into.",
    description:
      "We turn complex businesses into spaces people can explore. Strategy, content, spatial design and audiovisual engineering come together in one visitor journey.",
    image: "lab",
    capabilities: [
      "Executive briefing centres",
      "Innovation centres",
      "Product demonstration spaces",
      "Interactive AV and control systems",
    ],
    stages: [
      "Discovery",
      "Visitor journey",
      "Spatial design",
      "Content and software",
      "Integration and handover",
    ],
  },
  {
    slug: "immersive-experiences",
    name: "Immersive & spatial experiences",
    short: "Immersive",
    title: "Beyond the screen.",
    description:
      "Rooms, simulators and virtual environments that respond to the people inside them.",
    image: "spatial",
    capabilities: [
      "Projection mapping",
      "AR, VR and mixed reality",
      "Digital twins and simulators",
      "Anamorphic content",
    ],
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
    name: "Digital & AI applications",
    short: "Digital",
    title: "Interfaces with a purpose.",
    description:
      "We design software that lets people explore a product, operate a space or find an answer at the point of need.",
    image: "work-14",
    capabilities: [
      "Conversational interfaces",
      "Product configurators",
      "Touchscreen applications",
      "Real-time 3D and gamification",
    ],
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
    name: "Phygital & event experiences",
    short: "Events",
    title: "Built for a live audience.",
    description:
      "Interactive pavilions, exhibitions and brand activations designed around what the audience sees, touches and takes away.",
    image: "entrance",
    capabilities: [
      "Interactive pavilions",
      "Touch walls and tables",
      "Digital product showcases",
      "Live event content",
    ],
    stages: [
      "Audience brief",
      "Journey design",
      "Content and technology",
      "Fabrication",
      "On-site integration",
    ],
  },
];

export const articles = [
  {
    slug: "planning-an-experience-centre",
    title: "What goes into an experience centre?",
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
    title: "LED wall or projection?",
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
    title: "From storyboard to finished film",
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
export const technologies = [
  [
    "Generative AI",
    "Develop and compare visual directions during film pre-production.",
    0,
  ],
  [
    "Spatial computing",
    "Place digital information within a physical environment.",
    2,
  ],
  ["Computer vision", "Use visual input to detect a change in a scene.", 3],
  [
    "Gesture recognition",
    "Give a visitor touch-free control of an installation.",
    3,
  ],
  ["Digital twins", "Explore a model of a physical space or system.", 2],
  ["Real-time 3D", "Let an audience rotate, configure or navigate a scene.", 3],
  [
    "Advanced displays",
    "Select display surfaces, pixel pitch and viewing geometry for the room.",
    1,
  ],
  [
    "Conversational AI",
    "Guide a visitor through a subject using questions and follow-ups.",
    3,
  ],
] as const;
export const enquiry = (slug: string, project?: string) =>
  "/contact/?service=" +
  encodeURIComponent(slug) +
  (project ? "&project=" + encodeURIComponent(project) : "");
