// Website copy from "Morph — Complete Website Copy" (Kontra direction, copy for review 01).
// Facts, routes, films and media stay attached to their existing records in projects.json,
// guides.json and collections.json; this file holds the wording only.

export type Link = [label: string, href: string];
export type Block =
  | { kind: "list"; label: string; title?: string; items: string[] }
  | { kind: "groups"; label: string; title?: string; groups: [string, string][] }
  | { kind: "steps"; label: string; title?: string; steps: [string, string][] }
  | { kind: "statement"; label: string; title: string; body: string }
  | { kind: "work"; label: string; title?: string; slugs: string[]; cta: Link }
  | { kind: "links"; label: string; title?: string; links: Link[] }
  | { kind: "faq"; label: string; items: [string, string][] }
  | { kind: "reading"; label: string; slugs: string[] }
  | { kind: "visit" };

export type ServiceCopy = {
  slug: string;
  parent: string;
  name: string; // descriptive service name, kept visible beside the creative headline
  eyebrow: string;
  title: string;
  lede: string;
  cta: Link;
  image: string;
  blocks: Block[];
  closing: { title: string; cta: Link };
};

const ask = (service: string, project?: string) =>
  "/contact/?service=" + service + (project ? "&project=" + encodeURIComponent(project) : "");

export const tagline = "Stories that move. Spaces that respond. Technology that thinks.";

export const home = {
  eyebrow: "Creative technology & experience engineering",
  title: "We make the unexpected real",
  lede:
    "Stories that move. Spaces that respond. Technology that thinks. We bring filmmaking, immersive experiences and intelligent applications together to create what’s next.",
  ctas: [["Explore our work", "/case-studies/"], ["Start a project", "/contact/"]] as Link[],
  row: ["Film", "Experience", "Technology", "Bengaluru, India — working worldwide"],
  partners: { label: "Brand partners", title: "Big ambitions. Bigger possibilities", body: "Creating with 100+ brands across industries and geographies." },
  studio: {
    label: "Studio",
    title: "We are Morph",
    body: "Filmmakers. Storytellers. Designers. Technologists. Engineers. Different minds working together to turn imagination into reality.",
    cta: ["Meet Morph", "/about/"] as Link,
  },
  work: {
    label: "Featured work",
    title: "Ideas don’t belong on paper",
    items: [
      ["wipro-silicon-valley-innovation-centre", "Enterprise innovation, made tangible."],
      ["baxter-experiences", "A new way to experience healthcare."],
      ["etihad-etihad-guest", "Etihad Guest, UAE."],
    ] as [string, string][],
    cta: ["See all work", "/case-studies/"] as Link,
  },
  services: { label: "Services", title: "Beyond disciplines", cta: ["Explore services", "/services/"] as Link },
  about: {
    label: "About",
    title: "Many minds. One Morph",
    body: "We don’t believe creative thinking and engineering belong in separate rooms. We bring them together from the beginning.",
  },
  stats: [["2009", "Established"], ["1,000+", "Projects"], ["100+", "Brands"]] as [string, string][],
  showreel: { label: "Showreel", title: "Don’t just read about it", body: "A glimpse into the stories, spaces and technologies we’ve brought to life." },
  method: {
    label: "Studio method",
    title: "Ideas into existence",
    steps: ["Question the brief", "Imagine the possibilities", "Shape the story", "Create the content", "Engineer the experience", "Make it real"],
  },
  why: {
    label: "Why Morph",
    title: "We don’t just imagine. We engineer",
    body: "One integrated team connects creative development, production, software, display systems, fabrication and installation. Less fragmentation. More clarity.",
  },
  tech: {
    label: "Emerging technology",
    title: "Playing with tomorrow",
    body: "Twelve technologies. One purpose: make the experience more meaningful.",
    cta: ["Explore the technology library", "/emerging-technologies/"] as Link,
  },
  insights: {
    label: "Insights",
    title: "Never done exploring",
    body: "Ideas, practical guides and perspectives from the intersection of creativity and technology.",
    slugs: ["experience-centre-cost-india", "ai-or-live-action", "from-storyboard-to-film"],
    cta: ["Read our insights", "/insights/"] as Link,
  },
  faq: [
    ["What does Morph do?", "We create films, immersive experiences and intelligent digital solutions across three interconnected disciplines."],
    ["Can you take a project from concept to installation?", "Yes. Creative development, content, engineering, software, fabrication and delivery can be brought together under one brief."],
    ["Do you work internationally?", "Yes. We are based in Bengaluru, have a presence in the UAE and work with global brands."],
    ["Can we engage you for just one service?", "Yes. Start with one discipline or bring several together around a single experience."],
  ] as [string, string][],
  closing: {
    title: "Let’s make what’s next",
    body: "Big idea? Small thought? Something nobody has quite figured out yet?",
    cta: ["Start a conversation", "/contact/"] as Link,
  },
};

// The three disciplines, in the order the copy introduces them.
export const disciplines = [
  {
    slug: "ai-film-production",
    name: "Films & AI Filmmaking",
    title: "Stories without borders",
    body: "Cinematic craft meets generative AI. From live-action films to entirely imagined worlds, we create with the story in mind.",
    hub: "Traditional production, generative AI, hybrid films, animation, visual effects and restoration. The method serves the story.",
    cta: "Explore filmmaking",
    tags: ["Traditional production", "Generative AI", "Hybrid films", "Animation", "Visual effects", "Restoration"],
    image: "work-20",
  },
  {
    slug: "experience-centers",
    name: "Immersive Experience Centres & Events",
    title: "Spaces that speak",
    body: "From a first impression to a lasting connection. We design and deliver interactive spaces, exhibitions and brand experiences from concept to installation.",
    hub: "Corporate and customer experience centres, innovation hubs, exhibitions, pavilions and events. From the empty room to the complete environment.",
    cta: "Explore experiences",
    tags: ["Experience centres", "Innovation hubs", "Exhibitions", "Pavilions", "Events"],
    image: "lab",
  },
  {
    slug: "interactive-applications",
    name: "Digital & AI Application Technology",
    title: "Technology with imagination",
    body: "Intelligent applications, real-time environments and interaction that make the physical and digital worlds work together.",
    hub: "Interactive software, immersive display systems, XR, digital twins, custom simulators, virtual experts and conversational interfaces.",
    cta: "Explore technology",
    tags: ["Interactive software", "XR", "Digital twins", "Custom simulators", "Virtual experts"],
    image: "spatial",
  },
];

export const servicesHub = {
  eyebrow: "What we create",
  title: "Three disciplines. No creative boundaries",
  lede: "Films, environments and applications designed to work on their own — or together as one experience.",
  startLabel: "Find your starting point",
  ways: [
    ["Focused project", "One defined creative or technical requirement, scoped around your audience and deliverables."],
    ["Integrated experience", "Bring film, space and interaction together around a shared story."],
    ["Concept to completion", "One team across design, content, development, integration, fabrication and installation."],
  ] as [string, string][],
  method: { steps: ["Strategy", "Concept", "Design", "Content", "Technology", "Build"], body: "Clear milestones, shared decisions and a scope designed around the project." },
  faq: [
    ["What does a project cost?", "The scope, content, hardware, location, production method and deliverables shape the estimate. We’ll define those together before quoting."],
    ["How long does a project take?", "Film, software and physical builds have different schedules. We agree a timeline after establishing the brief and technical requirements."],
  ] as [string, string][],
  closing: { title: "Give us something to imagine", cta: ["Discuss your project", "/contact/"] as Link },
};

export const servicePages: ServiceCopy[] = [
  {
    slug: "ai-film-production", parent: "ai-film-production", name: "Films & AI Filmmaking", image: "work-20",
    eyebrow: "Powered by imagination. Directed by filmmakers.",
    title: "Stories without borders",
    lede: "We create films with the freedom of AI and the judgment of filmmakers. Live action, CGI and generative workflows come together to make ambitious stories possible without losing sight of the craft.",
    cta: ["Let’s make a film", ask("ai-film-production")],
    blocks: [
      { kind: "list", label: "What we create", items: ["AI-generated films and commercials", "Hybrid AI/live-action productions", "Corporate and brand films", "Launch films and product demonstrations", "Enterprise case studies", "Cinematic 3D animation and CGI", "Virtual presenters and generated characters", "Multilingual content and localisation", "Digital advertising and social content", "Visual effects and post-production"] },
      { kind: "groups", label: "Three ways to tell the story", groups: [["Traditional filmmaking", "Real people, places and performances. When authenticity matters, capture it."], ["Generative AI filmmaking", "Invent environments, visualise concepts and develop imagery that is difficult to capture conventionally."], ["Hybrid production", "Blend filmed performance, 3D and generated sequences into a coherent cinematic language."]] },
      { kind: "steps", label: "The method", steps: [["Brief", "Understand the message and audience."], ["Script & storyboard", "Give the story structure and visual direction."], ["Visual development", "Establish the look, continuity and production approach."], ["Production", "Capture, animate and generate the approved shots."], ["Edit & finish", "Bring pacing, colour, sound and delivery formats together."]] },
      { kind: "links", label: "Beyond production", links: [["Professional AI Video Production", "/ai-video-production/"], ["Corporate Film Production", "/film-production/"], ["Film Digitisation & Restoration", "/film-restoration/"]] },
      { kind: "work", label: "Work in motion", slugs: ["etihad-etihad-guest", "wipro-5g-connectivity", "adnic-automation-anywhere-testimonial-video"], cta: ["Watch selected work", "/case-studies/?service=ai-film-production"] },
      { kind: "statement", label: "Why Morph", title: "Tools change. Storytelling doesn’t", body: "Our creative directors, filmmakers, designers and technologists collaborate on the same brief, from the first frame to the finished film." },
      { kind: "faq", label: "Production questions", items: [["Can you combine AI and live action?", "Yes. We evaluate the script, visual continuity and required product or performance accuracy to choose the right mix."], ["How is a film priced?", "The estimate depends on length, complexity, shoot requirements, visual development, revisions and delivery versions."]] },
      { kind: "reading", label: "Related reading", slugs: ["ai-or-live-action", "from-storyboard-to-film"] },
    ],
    closing: { title: "Tell us the story", cta: ["Discuss a film project", ask("ai-film-production")] },
  },
  {
    slug: "ai-video-production", parent: "ai-film-production", name: "Professional AI video production", image: "work-17",
    eyebrow: "One creative direction. Multiple possibilities.",
    title: "More than one final frame",
    lede: "Build a campaign around a shared visual language, then adapt it for product stories, different audiences, languages and formats. We create AI-powered video with consistency at the centre of the process.",
    cta: ["Discuss an AI video project", ask("ai-film-production", "Professional AI video production")],
    blocks: [
      { kind: "list", label: "What we create", items: ["AI-generated films and advertisements", "Generated characters and virtual presenters", "Multilingual versions", "Digital campaign films and social cutdowns"] },
      { kind: "steps", label: "How we make it", steps: [["Map", "Map the audience and channels."], ["Storyboard", "Approve a master storyboard."], ["Prototype", "Prototype a representative version."], ["Localise", "Localise the approved edit."], ["Deliver", "Check each delivery format."]] },
      { kind: "statement", label: "Built for the brief", title: "Built for the brief", body: "Set the rules for the character, product, visual style and message before producing variants. Each version should feel like the same campaign, not a different idea." },
      { kind: "work", label: "Related work", slugs: ["etihad-etihad-guest", "wipro-5g-connectivity", "adnic-automation-anywhere-testimonial-video"], cta: ["Watch selected work", "/case-studies/?service=ai-film-production"] },
      { kind: "links", label: "Explore more", links: [["Films & AI Filmmaking", "/ai-film-production/"], ["Corporate Film Production", "/film-production/"], ["Film Digitisation & Restoration", "/film-restoration/"]] },
      { kind: "reading", label: "Related reading", slugs: ["ai-or-live-action", "from-storyboard-to-film"] },
    ],
    closing: { title: "One story. A world of versions", cta: ["Discuss an AI video project", ask("ai-film-production", "Professional AI video production")] },
  },
  {
    slug: "film-production", parent: "ai-film-production", name: "Corporate film production", image: "work-18",
    eyebrow: "The story behind the business",
    title: "Real stories. Cinematic intent",
    lede: "Your people, products and places contain the story. We find the strongest way to tell it, from a first conversation to a finished film that makes the business easier to understand.",
    cta: ["Plan your film", ask("ai-film-production", "Corporate film production")],
    blocks: [
      { kind: "list", label: "What we create", items: ["Corporate and brand films", "Launch films and product demonstrations", "Enterprise case studies", "Interviews", "Cinematic 3D animation and CGI", "VFX and post-production"] },
      { kind: "steps", label: "From location to edit", steps: [["Research", "Research the story."], ["Plan", "Plan interviews and locations."], ["Storyboard", "Storyboard the shoot."], ["Capture", "Capture picture and sound."], ["Edit", "Edit and master."]] },
      { kind: "statement", label: "Craft meets clarity", title: "Craft meets clarity", body: "Complex products need more than a beautiful shot. We translate technical detail into a clear visual narrative while keeping the facts grounded in the approved brief." },
      { kind: "work", label: "Related work", slugs: ["etihad-etihad-guest", "wipro-5g-connectivity", "adnic-automation-anywhere-testimonial-video"], cta: ["Watch selected work", "/case-studies/?service=ai-film-production"] },
      { kind: "links", label: "Explore more", links: [["Films & AI Filmmaking", "/ai-film-production/"], ["Professional AI Video Production", "/ai-video-production/"], ["Film Digitisation & Restoration", "/film-restoration/"]] },
      { kind: "reading", label: "Related reading", slugs: ["ai-or-live-action", "from-storyboard-to-film"] },
    ],
    closing: { title: "Make your business story worth watching", cta: ["Plan your film", ask("ai-film-production", "Corporate film production")] },
  },
  {
    slug: "film-restoration", parent: "ai-film-production", name: "Film digitisation & restoration", image: "work-19",
    eyebrow: "The past, preserved for the future",
    title: "Some stories deserve another life",
    lede: "Archive material holds stories that should remain accessible. We assess the source, agree a restoration brief and prepare digital masters suited to preservation and viewing.",
    cta: ["Discuss your material", ask("ai-film-production", "Film digitisation & restoration")],
    blocks: [
      { kind: "list", label: "What we deliver", items: ["Archive assessment", "Digitisation planning", "Restoration briefs", "Preservation copies and viewing copies"] },
      { kind: "steps", label: "The method", steps: [["Inventory", "Inventory the source."], ["Inspect", "Inspect its condition."], ["Sample", "Agree a representative sample."], ["Review", "Review the transfer."], ["Deliver", "Deliver the approved masters."]] },
      { kind: "statement", label: "Preserve the character", title: "Preserve the character", body: "The material determines the approach. The objective is to retain the original story and visual character while making it usable in the agreed digital format." },
      { kind: "links", label: "Explore more", links: [["Films & AI Filmmaking", "/ai-film-production/"], ["Corporate Film Production", "/film-production/"], ["Professional AI Video Production", "/ai-video-production/"], ["View the film archive", "/case-studies/?service=ai-film-production"]] },
    ],
    closing: { title: "Bring the archive forward", cta: ["Discuss your material", ask("ai-film-production", "Film digitisation & restoration")] },
  },
  {
    slug: "experience-centers", parent: "experience-centers", name: "Immersive Experience Centres & Events", image: "lab",
    eyebrow: "Experiences engineered from the ground up",
    title: "Spaces that speak",
    lede: "We design and build environments where complex ideas become tangible. Strategy, spatial design, original content, interactive software, audiovisual systems and fabrication work together to turn a space into a journey.",
    cta: ["Imagine your space", ask("experience-centers")],
    blocks: [
      { kind: "groups", label: "What we build", groups: [["Enterprise & innovation", "Corporate, customer and executive briefing centres; technology and innovation hubs; product demonstration centres; AI-powered centres."], ["Sector-specific environments", "Semiconductor and manufacturing experience centres; healthcare and pharmaceutical centres; digital museums and visitor centres; interactive brand spaces."], ["Events & exhibitions", "Interactive pavilions, technology-enabled installations, digital product showcases, life-sized replicas and custom experiential activations."], ["Interactive encounters", "Touch walls and tables; holographic and anamorphic displays; gamified installations; AR, VR and MR; custom simulations; AI-powered digital presenters."]] },
      { kind: "visit" },
      { kind: "steps", label: "The experience method", steps: [["Concept", "Map the visitor journey."], ["Content", "Turn business knowledge into engaging stories."], ["Technology", "Select the systems that support the interaction."], ["Design", "Resolve space, form, sightlines and usability."], ["Build", "Fabricate, integrate, install and commission."]] },
      { kind: "links", label: "Related solutions", links: [["Turnkey Innovation & Technology Centres", "/innovation-centers/"], ["Interactive Exhibition Experiences", "/exhibition-experiences/"], ["Digital & AI Application Technology", "/interactive-applications/"], ["Films & AI Filmmaking", "/ai-film-production/"]] },
      { kind: "work", label: "Work built to be experienced", slugs: ["wipro-silicon-valley-innovation-centre", "wipro-brand-experience-centre", "baxter-experiences", "tata-elxsi-experiences"], cta: ["View experience projects", "/case-studies/?service=experience-centers"] },
      { kind: "statement", label: "Why Morph", title: "One brief. One connected build", body: "Creative, software, AV and fabrication teams work together, so the experience isn’t lost between design and installation." },
      { kind: "faq", label: "Planning questions", items: [["Can you upgrade an existing space?", "Yes. Begin with an assessment of the visitor journey, existing infrastructure, content and technical systems."], ["Can Morph deliver the complete installation?", "Yes. We bring strategy, content, technology, spatial design and physical implementation together."]] },
      { kind: "reading", label: "Related reading", slugs: ["experience-centre-cost-india", "ai-powered-experience-centre", "immersive-exhibition-pavilion", "phygital-marketing"] },
    ],
    closing: { title: "Give your story a space", cta: ["Discuss an experience centre", ask("experience-centers")] },
  },
  {
    slug: "innovation-centers", parent: "experience-centers", name: "Turnkey innovation & technology centres", image: "work-5",
    eyebrow: "Innovation made tangible",
    title: "A place for the next idea",
    lede: "An innovation centre should do more than display technology. It should give visitors a way to understand it, question it and discover what they can do with it.",
    cta: ["Plan your innovation centre", ask("experience-centers", "Turnkey innovation & technology centres")],
    blocks: [
      { kind: "list", label: "What we build", items: ["Innovation and technology centres", "Executive briefing centres", "Hands-on demonstration stations", "Layouts designed for evolving exhibits", "Presenter controls and operating guides"] },
      { kind: "steps", label: "How it comes together", steps: [["Define", "Define the conversation."], ["Map", "Map the demonstrations."], ["Content", "Build the content."], ["Integrate", "Integrate the technology."], ["Resolve", "Resolve the space."], ["Hand over", "Install and hand over."]] },
      { kind: "statement", label: "Designed for change", title: "Designed for change", body: "Innovation doesn’t stand still. Plan demonstrations, controls and content modules around future updates, so the next product can fit into the journey." },
      { kind: "work", label: "Work to explore", slugs: ["wipro-silicon-valley-innovation-centre", "tata-elxsi-experiences", "baxter-experiences"], cta: ["View experience projects", "/case-studies/?service=experience-centers"] },
      { kind: "links", label: "Related solutions", links: [["Immersive Experience Centres & Events", "/experience-centers/"], ["Interactive Exhibition Experiences", "/exhibition-experiences/"]] },
      { kind: "reading", label: "Related reading", slugs: ["planning-an-experience-centre", "emerging-technologies-in-centres"] },
    ],
    closing: { title: "Don’t just show innovation. Let people explore it", cta: ["Plan your innovation centre", ask("experience-centers", "Turnkey innovation & technology centres")] },
  },
  {
    slug: "exhibition-experiences", parent: "experience-centers", name: "Interactive exhibition experiences", image: "work-21",
    eyebrow: "From the aisle to a conversation",
    title: "Be the space people stop for",
    lede: "An exhibition has moments to attract attention and minutes to tell a meaningful story. We bring spatial design, content, technology and on-site execution together to create a coherent visitor journey.",
    cta: ["Discuss your exhibition", ask("experience-centers", "Interactive exhibition experiences")],
    blocks: [
      { kind: "list", label: "What we build", items: ["Interactive pavilions", "Touchscreen walls and tables", "Holographic and anamorphic displays", "Life-sized product replicas", "Technology-enabled exhibits"] },
      { kind: "steps", label: "The show-floor method", steps: [["Map", "Map the audience and footprint."], ["Route", "Design the visitor route."], ["Prototype", "Prototype key interactions."], ["Rehearse", "Rehearse off site."], ["Commission", "Install and commission."]] },
      { kind: "statement", label: "Designed for real events", title: "Designed for real events", body: "A first impression is only the beginning. Consider short and long demonstrations, queues, resetting the exhibit, alternative interaction routes and the venue’s constraints." },
      { kind: "work", label: "Selected work", slugs: ["multiple-gitex", "alfanar-middle-east-electricity", "informa-arab-health"], cta: ["View experience projects", "/case-studies/?service=experience-centers"] },
      { kind: "links", label: "Related solutions", links: [["Immersive Experience Centres & Events", "/experience-centers/"], ["Turnkey Innovation & Technology Centres", "/innovation-centers/"], ["Air Show Experiences", "/aero-show-experience/"]] },
      { kind: "reading", label: "Related reading", slugs: ["immersive-exhibition-pavilion", "phygital-marketing"] },
    ],
    closing: { title: "Make the next conversation happen here", cta: ["Discuss your exhibition", ask("experience-centers", "Interactive exhibition experiences")] },
  },
  {
    slug: "interactive-applications", parent: "interactive-applications", name: "Digital & AI Application Technology", image: "spatial",
    eyebrow: "Intelligence meets interaction",
    title: "Technology with imagination",
    lede: "We design digital solutions that respond to people, explain information intuitively and make new kinds of interaction possible. From intelligent software to immersive environments, technology is built around the experience — not the other way around.",
    cta: ["Explore a digital solution", ask("interactive-applications")],
    blocks: [
      { kind: "groups", label: "What we create", groups: [["Immersive digital environments", "Projection rooms; interactive walls and floors; 360-degree environments; AR, VR and MR; projection mapping; anamorphic 3D; holographic experiences; interactive LED installations."], ["Intelligence & applications", "AI interactive applications; virtual subject matter experts; conversational interfaces; gesture and voice control; object recognition; sales enablement platforms; touchscreen applications."], ["Simulation & visualisation", "Digital twins and virtual environments; custom-built simulators; interactive product configurators; gamified learning; real-time 3D applications."], ["Digital products", "Websites, digital platforms and custom enterprise software."]] },
      { kind: "steps", label: "How we work", steps: [["Discovery", "Identify the task and the audience."], ["Interaction design", "Map the experience and responses."], ["Prototype", "Test the key behaviour."], ["Content & development", "Build the interface, visual world and logic."], ["Integration", "Test the complete system where it will be used."]] },
      { kind: "links", label: "Explore the discipline", links: [["Custom-built simulators", "/simulators/"]] },
      { kind: "work", label: "Work in interaction", slugs: ["astrazeneca-virtual-reality", "bangalore-airport-dynamic", "mall-of-asia-abstract"], cta: ["Explore technology projects", "/case-studies/?service=interactive-applications"] },
      { kind: "statement", label: "Why Morph", title: "Good technology feels intuitive", body: "Our designers, filmmakers, developers and hardware specialists collaborate to make interfaces, environments and content feel like a single experience." },
      { kind: "reading", label: "Related reading", slugs: ["led-or-projection"] },
      { kind: "links", label: "Related solutions", links: [["Films & AI Filmmaking", "/ai-film-production/"], ["Immersive Experience Centres & Events", "/experience-centers/"]] },
    ],
    closing: { title: "Make interaction meaningful", cta: ["Discuss an application", ask("interactive-applications")] },
  },
  {
    slug: "simulators", parent: "interactive-applications", name: "Custom-built simulators", image: "train",
    eyebrow: "Learning by doing",
    title: "Put the experience in their hands",
    lede: "A simulator turns an explanation into an action. We connect physical controls, real-time visual environments and clear feedback to create purposeful demonstrations and facilitated learning experiences.",
    cta: ["Discuss a simulator", ask("interactive-applications", "Custom-built simulators")],
    blocks: [
      { kind: "list", label: "What we create", items: ["Interactive product demonstrations", "Physical controls with digital feedback", "Real-time visual environments", "Facilitated learning experiences"] },
      { kind: "steps", label: "The method", steps: [["Define", "Define the task."], ["Map", "Map input and response."], ["Prototype", "Prototype the interaction."], ["Test", "Test with participants."], ["Integrate", "Fine-tune and integrate."]] },
      { kind: "statement", label: "Designed around an objective", title: "Designed around an objective", body: "Start with what a participant should understand or be able to do. Every control, visual cue and response should help them reach that objective." },
      { kind: "work", label: "Explore related work", slugs: ["astrazeneca-virtual-reality", "bangalore-airport-dynamic", "mall-of-asia-abstract"], cta: ["Explore technology projects", "/case-studies/?service=interactive-applications"] },
      { kind: "links", label: "Related solution", links: [["Digital & AI Application Technology", "/interactive-applications/"]] },
      { kind: "reading", label: "Related reading", slugs: ["led-or-projection"] },
    ],
    closing: { title: "Let people experience the difference", cta: ["Discuss a simulator", ask("interactive-applications", "Custom-built simulators")] },
  },
];

export const about = {
  eyebrow: "Established in 2009 — Bengaluru, India",
  title: "Many minds. One Morph",
  lede: "We are Morph Digital Solutions: filmmakers, storytellers, designers, software developers, technologists and experience engineers. Together, we turn complicated ideas into experiences people can understand.",
  different: [
    ["No disconnected disciplines.", "Creative development, film and 3D content, interactive software, display engineering, fabrication and on-site installation work together. A connected brief keeps the story, technology and build aligned."],
    ["Built, not just designed.", "Our workshop supports full-scale replicas, mock-ups, interactive walls, smart tables with object recognition and simulator cockpits. Ideas can move directly into physical development."],
    ["Beyond the opening day.", "Our in-house service team provides direct support, maintenance and repair, including chip-level display repairs and cloud monitoring where supported."],
  ] as [string, string][],
  people: ["Filmmakers", "Designers", "Storytellers", "Software developers", "Technologists", "Experience engineers"],
  where: "From Bengaluru to the UAE and beyond. Our projects span India, Dubai and California, from enterprise campuses and experience centres to exhibitions and live events.",
  industries: ["Technology", "Banking and financial services", "Healthcare", "Pharmaceuticals", "Manufacturing", "Aerospace", "Automotive", "Retail", "Hospitality"],
  work: "Explore projects for Wipro, Baxter, RMZ Ecoworld, Business Sweden and Tata Elxsi, alongside exhibition and event experiences.",
  closing: { title: "Meet the people who make it real", cta: ["Start a conversation", "/contact/"] as Link },
};

export const emerging = {
  eyebrow: "The technology library",
  title: "Playing with tomorrow",
  lede: "We explore technology to find better ways of explaining, engaging and experiencing. The question is never simply what a tool can do. It’s what it can do for the idea.",
  listTitle: "12 technologies. 12 starting points",
  items: [
    ["Generative AI", "Explore and create imagery, visual concepts and digital content from a defined creative brief. Useful for concept development, campaign variations and imagined environments.", "/insights/from-storyboard-to-film/"],
    ["AI Filmmaking", "Bring generative imagery into cinematic workflows, using direction, continuity and editing to create coherent films.", "/ai-film-production/"],
    ["Spatial Computing", "Connect digital content with physical space and movement. Design interactions around location, depth and context rather than a flat screen.", "/case-studies/liphue-smart-mirror-ecommerce/"],
    ["Digital Twins", "Use digital representations of products, spaces or systems to explore details, explain relationships and demonstrate scenarios.", "/insights/emerging-technologies-in-centres/"],
    ["Gesture Recognition", "Make movement an interface. Translate deliberate gestures into feedback for hands-free demonstrations and immersive installations.", "/interactive-applications/"],
    ["Conversational AI", "Create guided interactions that answer questions from approved knowledge and provide an appropriate route to human support.", "/insights/ai-powered-experience-centre/"],
    ["Advanced LED Displays", "Engineer modular display environments around viewing distance, pixel pitch, brightness, space and serviceability.", "/media/"],
    ["Projection Mapping", "Use mapped imagery to transform physical surfaces, objects and architecture into dynamic storytelling environments.", "/case-studies/tata-elxsi-experiences/"],
    ["Computer Vision", "Interpret visual inputs to enable recognition-based interactions, object discovery and responsive digital experiences.", "/case-studies/liphue-smart-mirror-ecommerce/"],
    ["Simulation & Gamification", "Turn learning and demonstration into participation through clear objectives, input, feedback and interactive challenges.", "/case-studies/herbalife-interactive-cycling-experience/"],
    ["AI Digital Humans", "Develop virtual presenters that make approved information accessible through a designed personality and conversational or pre-produced content.", "/insights/ai-powered-experience-centre/"],
    ["Real-time 3D & XR", "Build responsive 3D environments and extended-reality experiences that let audiences explore products, spaces and ideas interactively.", "/case-studies/astrazeneca-virtual-reality/"],
  ] as [string, string, string][],
  practice: [["Browse LED displays", "/media/"], ["View projects", "/case-studies/"], ["Read the guides", "/insights/"]] as Link[],
  closing: { title: "Technology is the tool. Experience is the point", cta: ["Discuss what you want to create", "/contact/"] as Link },
};

export const work = {
  eyebrow: "Selected work",
  title: "Ideas don’t belong on paper",
  lede: "From enterprise centres and cinematic films to interactive installations and digital platforms. These are the ideas that made it out into the world.",
  closing: { title: "What could we make together?", cta: ["Discuss your project", "/contact/"] as Link },
};

// Card and page copy for each project; slug → [eyebrow, headline, body, secondary CTA].
export const projectCopy: Record<string, { eyebrow: string; title: string; body: string; more: Link }> = {
  "baxter-experiences": { eyebrow: "Healthcare experience centre — Bengaluru", title: "Healthcare, made tangible.", body: "Baxter's experience centre brings healthcare stories into a physical environment. Projection, VR, film and a multitouch table offer different ways to explore the material.", more: ["Discuss a similar project", ask("experience-centers", "Baxter")] },
  "rmz-ecoworld-30-experiences": { eyebrow: "Experience installation — Bengaluru", title: "See the space differently.", body: "An interactive property experience that connects the development with its surroundings. The iPad-controlled model lets visitors explore spatial relationships and the neighbourhood.", more: ["Explore experience centres", "/experience-centers/"] },
  "business-sweden-space-experiences": { eyebrow: "International experiential installation — Delhi", title: "A space for new connections.", body: "An international showroom experience that brings together custom hardware, film, interactive walls and integrated data. Different elements work together to make the space part of the story.", more: ["Discuss a similar project", ask("experience-centers", "Business Sweden")] },
  "tata-elxsi-experiences": { eyebrow: "Technology experience centre — Bengaluru", title: "Innovation you can experience.", body: "A technology-led environment for exploring the ideas and capabilities behind Tata Elxsi. The project makes technology itself part of the visitor experience.", more: ["Explore technology centres", "/innovation-centers/"] },
  "wipro-silicon-valley-innovation-centre": { eyebrow: "Enterprise innovation centre — California", title: "The next idea, made tangible.", body: "A project film for Wipro's Silicon Valley Innovation Centre, showcasing an environment dedicated to enterprise innovation.", more: ["Discuss a similar project", ask("experience-centers", "Wipro")] },
  "mall-of-asia-abstract": { eyebrow: "Abstract visual experience — Bengaluru", title: "Beyond the familiar.", body: "Abstract visual expression for Mall of Asia. A distinctly digital experience that places movement, form and visual perception at the centre.", more: ["Explore immersive technology", "/interactive-applications/"] },
  "mall-of-asia-nature": { eyebrow: "Nature-inspired experience — Bengaluru", title: "A moment of nature.", body: "A nature-themed experience created for Mall of Asia, bringing a different visual world into a retail environment.", more: ["Explore immersive technology", "/interactive-applications/"] },
  "bangalore-airport-dynamic": { eyebrow: "Interactive passenger engagement — Bengaluru", title: "More than a moment in transit.", body: "A dynamic airport experience that invites passengers to engage with digital content as part of their journey.", more: ["Explore digital experiences", "/interactive-applications/"] },
  "wipro-brand-experience-centre": { eyebrow: "Corporate brand experience centre — Bengaluru", title: "Step inside the brand.", body: "A dedicated space for exploring Wipro's enterprise story and brand capabilities through an experiential format.", more: ["Discuss an experience centre", ask("experience-centers", "Wipro")] },
  "herbalife-interactive-cycling-experience": { eyebrow: "Gamified brand experience — Bengaluru", title: "Participation in motion.", body: "A cycling activation that turns physical movement into digital interaction. Visitors become active participants rather than simply watching the experience.", more: ["Explore gamification", "/emerging-technologies/"] },
  "international-airport-ipl-cricket-mania": { eyebrow: "Cricket-themed activation — Bengaluru", title: "Bring the game into the journey.", body: "IPL Cricket Mania brings the excitement of cricket into an airport experience, connecting a familiar sporting theme with a passenger-facing activation.", more: ["Discuss a brand activation", ask("interactive-applications", "International Airport")] },
  "blr-pulse-app-promotion": { eyebrow: "App promotion — Bengaluru", title: "Discover the journey.", body: "An app promotion for BLR Pulse, communicating a digital service in the context of the Bengaluru airport journey.", more: ["Explore digital technology", "/interactive-applications/"] },
  "glance-website": { eyebrow: "Website — Bengaluru", title: "A digital point of connection.", body: "A web project for Glance, bringing the brand into an online experience designed around digital communication.", more: ["Discuss a digital platform", ask("interactive-applications", "Glance")] },
  "liphue-smart-mirror-ecommerce": { eyebrow: "Smart mirror & ecommerce — Hyderabad", title: "Try the possibility.", body: "A smart mirror and ecommerce experience that connects physical discovery with digital product exploration. The mirror makes the interaction a part of the shopping journey.", more: ["Explore interactive applications", "/interactive-applications/"] },
  "astrazeneca-virtual-reality": { eyebrow: "Healthcare virtual reality experience — Dubai", title: "Step inside the story.", body: "A virtual reality film for AstraZeneca, using an immersive format to communicate healthcare material through a different viewing experience.", more: ["Explore XR", "/emerging-technologies/"] },
  "infosys-bpm-virtual-onboarding": { eyebrow: "Virtual onboarding — Bengaluru", title: "A first day, reimagined.", body: "A virtual onboarding project for Infosys BPM, bringing the introduction experience into a digital environment.", more: ["Discuss an intelligent application", ask("interactive-applications", "Infosys BPM")] },
  "etihad-etihad-guest": { eyebrow: "Etihad Guest — UAE", title: "A story beyond the journey.", body: "A filmmaking project for Etihad Guest, bringing the programme into a visual storytelling format.", more: ["Explore filmmaking", "/ai-film-production/"] },
  "wipro-5g-connectivity": { eyebrow: "5G connectivity — MWC", title: "Make connectivity visible.", body: "A project focused on Wipro's 5G connectivity story for Mobile World Congress, translating a technology theme into visual communication.", more: ["Explore filmmaking", "/ai-film-production/"] },
  "adnic-automation-anywhere-testimonial-video": { eyebrow: "Enterprise testimonial — Abu Dhabi", title: "The story in their own words.", body: "A testimonial video for ADNIC and Automation Anywhere, placing the enterprise customer story at the centre of the film.", more: ["Discuss a testimonial", ask("ai-film-production", "ADNIC")] },
  "v-guard-product-video": { eyebrow: "Product video — India", title: "Give the product a story.", body: "A product film for V-Guard, presenting the product through visual storytelling.", more: ["Explore product filmmaking", "/film-production/"] },
  "multiple-gitex": { eyebrow: "Exhibition pavilions — Dubai", title: "Where the next conversation begins.", body: "Technology-enabled exhibition experiences for GITEX exhibitors, bringing digital communication into the physical show-floor environment.", more: ["Explore exhibitions", "/exhibition-experiences/"] },
  "sgp-ces-las-vegas": { eyebrow: "CES Las Vegas", title: "Ideas for a global stage.", body: "A project listed in Morph's archive for SGP at CES Las Vegas.", more: ["Discuss an exhibition", ask("experience-centers", "SGP")] },
  "alfanar-middle-east-electricity": { eyebrow: "Middle East Electricity — Dubai", title: "Build the conversation.", body: "An exhibition project for Alfanar at Middle East Electricity, bringing the brand into an industry-focused event setting.", more: ["Explore exhibition experiences", "/exhibition-experiences/"] },
  "informa-arab-health": { eyebrow: "Arab Health — Dubai", title: "A space for healthcare conversations.", body: "An event project for Informa at Arab Health, within an exhibition environment focused on healthcare and industry exchange.", more: ["Discuss an event experience", ask("experience-centers", "Informa")] },
};

export const insightsPage = {
  eyebrow: "From inside the studio",
  title: "Never done exploring",
  lede: "Practical ideas, experiments and perspectives on the stories we tell, technologies we use and experiences we build. Written for the people commissioning what comes next.",
  topics: ["Experience Design", "Emerging Technology", "AI Filmmaking", "Enterprise Procurement", "Exhibition Design", "Brand Experience", "Industry Guides"],
};

// slug → name (descriptive title), eyebrow, headline, intro, sections, CTAs.
export const articleCopy: Record<string, { name: string; eyebrow: string; title: string; intro: string; sections: [string, string][]; ctas: Link[] }> = {
  "planning-an-experience-centre": { name: "Planning an enterprise experience centre", eyebrow: "Experience design", title: "Design the conversation before the room.", intro: "Before selecting displays or drawing a floor plan, ask what visitors should understand when they leave. The answer determines how the space needs to work.", sections: [["Give every stop a purpose.", "Map arrival, the opening demonstration, the deeper conversation and the exit. An executive briefing and a self-guided group visit require different journeys."], ["Prototype the interaction.", "Mock up one station at full scale with a representative display, rough interface and presenter. Test sightlines, reach, sound and the time needed to reset for another visitor."], ["Build for the operator.", "Provide clear start, pause and recovery controls. Agree how product content will be updated and who takes responsibility for the operating process after launch."]], ctas: [["Explore experience centre design", "/experience-centers/"]] },
  "led-or-projection": { name: "LED walls vs immersive projection systems", eyebrow: "Emerging technologies", title: "Choose the experience, then the screen.", intro: "An LED wall and an immersive projection system solve different spatial problems. The decision begins with the room, audience and programme, not the size of the display alone.", sections: [["Walk the space.", "Assess ambient light at its brightest, the closest viewing distance and the shadows visitors may create as they move."], ["Test the hardest content.", "Play small typography, dark imagery and fast movement on a representative setup. Judge it from the actual viewing position rather than a control desk."], ["Engineer for the second year.", "Compare access, mounting, power, maintenance and equipment space. Make servicing part of the installation plan, not an afterthought."]], ctas: [["Explore digital & AI technology", "/interactive-applications/"], ["Browse LED displays", "/media/"]] },
  "from-storyboard-to-film": { name: "How professional AI films are made", eyebrow: "AI filmmaking", title: "AI is a tool. Direction makes the film.", intro: "A professional AI film starts with creative decisions, not isolated generations. A shared visual brief connects generated imagery, animation and live footage.", sections: [["Decide what every shot needs to say.", "Specify subject, action, camera language and purpose. Identify the material that needs real capture and the scenes that can be constructed."], ["Test the sequence, not the still.", "Put representative shots together early. Check lighting, motion direction, character continuity and the transitions between techniques."], ["Finish as a filmmaker.", "Review sound, colour, pacing and titles in the edit. Check the final crops and aspect ratios so the message remains clear in every delivery."]], ctas: [["Explore films & AI filmmaking", "/ai-film-production/"]] },
  "experience-centre-cost-india": { name: "How much does a corporate experience centre cost in India?", eyebrow: "Enterprise procurement", title: "Budget the experience. Not just the floor area.", intro: "There isn't a meaningful universal cost per square foot for a technology-enabled experience centre. Price the same visitor journey and scope across suppliers before comparing estimates.", sections: [["Start with one exhibit.", "Ask each bidder to include the display, mount, content, software, installation and commissioning for a single functional station. Baxter's mix of projection, VR, film and multitouch demonstrates why exhibits cannot simply be counted as identical screens."], ["Clarify infrastructure.", "Document who provides power, cooling, network, acoustic treatment and installation access. Compare quantities, exclusions and taxes on a like-for-like basis."], ["Plan beyond opening.", "Include replacement equipment, content updates and operational support. A dependable rupee estimate requires a survey, agreed scope and supplier quotations."]], ctas: [["Discuss an experience centre brief", ask("experience-centers")]] },
  "ai-or-live-action": { name: "AI filmmaking vs traditional filmmaking", eyebrow: "Film commissioning", title: "What's the right way to tell the story?", intro: "Let the script decide whether a scene should be captured, generated or combined. A real testimonial and an imagined landscape demand different approaches.", sections: [["Identify the evidence.", "Record real speakers where their performance and words are the story. For product demonstrations, establish the physical details and movements that must be accurate."], ["Try the difficult transition.", "Cut a generated shot beside real footage at delivery size. Assess scale, lighting and motion before committing to the hybrid approach."], ["Compare complete production estimates.", "Include shoot days, visual development, usage approvals, edit time and all delivery versions. A changed character or performance can affect multiple shots."]], ctas: [["Plan your film", ask("ai-film-production")]] },
  "ai-powered-experience-centre": { name: "How to build an AI-powered experience centre", eyebrow: "Experience design", title: "Give intelligence a useful job.", intro: "An AI-powered centre works when visitors can ask a meaningful question and receive a useful, grounded response. Start with one clearly defined interaction.", sections: [["Bound the knowledge.", "Prepare approved product information and comparisons. Define what the assistant may answer, what should go to a person and who maintains the knowledge."], ["Rehearse the real environment.", "Test background noise, accents and network loss. Offer typed input and a presenter-controlled route. Observe when visitors need assistance."], ["Make updates manageable.", "Clarify who can change information, how updates are reviewed and how earlier versions can be restored. Rehearse handover with the operating team."]], ctas: [["Explore experience centres", "/experience-centers/"], ["Explore AI applications", "/interactive-applications/"]] },
  "choose-experience-centre-agency": { name: "How to choose an experience centre design agency", eyebrow: "Enterprise procurement", title: "Choose the team that owns the gaps.", intro: "A strong proposal should make responsibilities clear between the story, space, software, hardware and completed installation.", sections: [["Review a real project.", "Ask what the agency delivered itself and where partners were involved. The Business Sweden showroom illustrates how hardware, film, interaction and data can share a single brief."], ["Commission a working sample.", "Define one task and test it with a future operator. Check sightlines, reset time and the ability to complete the demonstration independently."], ["Examine handover.", "Clarify ownership of editable content, diagrams, credentials and spares. Find out who responds when an exhibit doesn't work during a visit."]], ctas: [["Meet Morph", "/about/"], ["Explore case studies", "/case-studies/"]] },
  "emerging-technologies-in-centres": { name: "Emerging technologies transforming corporate experience centres", eyebrow: "Experience engineering", title: "Make technology earn its place.", intro: "The right technology isn't the most impressive one in isolation. It's the one that helps a visitor understand the idea at that point in the journey.", sections: [["Reveal the invisible.", "Projection can put an explanation on a physical surface, while a digital model can show what is hidden inside a product. Choose the format that answers the intended question."], ["Give visitors a choice.", "RMZ's tablet-controlled property model lets a visitor explore the development in its neighbourhood context. Build prototypes around equally clear decisions."], ["Evaluate the experience.", "Ask first-time visitors to complete a task and explain what they understood. Observe hesitation and test recovery before the next visitor arrives."]], ctas: [["Explore our technology library", "/emerging-technologies/"]] },
  "ai-enterprise-storytelling": { name: "How AI is transforming enterprise storytelling", eyebrow: "Film commissioning", title: "Imagine freely. Communicate honestly.", intro: "AI can make invisible business concepts visible. But enterprise stories must distinguish real evidence from illustrative sequences.", sections: [["Know what is real.", "Organise interview material, approved quotations and product footage. Each factual statement should have a responsible source."], ["Develop the illustration.", "Storyboard an abstract idea, such as a signal travelling across a network. Generate visual options against the storyboard and ask a subject expert to check potentially misleading details."], ["Test the audience's interpretation.", "Show the edit to someone new to the product. If illustrative images are read as documentary evidence, revise or identify the visualisation appropriately."]], ctas: [["Explore films & AI filmmaking", "/ai-film-production/"]] },
  "immersive-exhibition-pavilion": { name: "How to create an immersive exhibition pavilion", eyebrow: "Exhibition design", title: "Design for the aisle. Build for the conversation.", intro: "An exhibition has its own conditions: crowds, noise, short visits and a fixed installation deadline. The design needs to work in that reality.", sections: [["Create two visit lengths.", "Give passers-by a clear product story. Place deeper demonstrations inside so a group can gather without blocking the entrance."], ["Rehearse the show.", "Test hall noise, interruptions, queues and an offline route. Provide an accessible way to try the central interaction."], ["Plan opening morning.", "Label playback files, cables and spares to match the build documents. Time the reset and include venue access, installation and removal in the budget."]], ctas: [["Explore exhibition experiences", "/exhibition-experiences/"]] },
  "phygital-marketing": { name: "What is phygital marketing?", eyebrow: "Brand experience", title: "Physical action. Digital response.", intro: "Phygital marketing links an action in the physical world with a digital experience that advances the brand story. The interaction should be clear from the first attempt.", sections: [["Give the action meaning.", "A bike, an object or a smart mirror can become an interface. Morph's Herbalife cycling activation and Liphue smart mirror illustrate these different ways to participate."], ["Prepare for the next person.", "Provide a clear introduction, responsive feedback and a reliable reset. Offer another route for people who cannot use the physical control."], ["Measure a useful outcome.", "Decide whether success means a completed demo, product comparison or follow-up. Collect relevant information through an appropriate consent process."]], ctas: [["Explore digital & AI technology", "/interactive-applications/"]] },
  "semiconductor-experience-centre": { name: "How to build a semiconductor experience centre", eyebrow: "Industry guide", title: "Make the microscopic meaningful.", intro: "Semiconductor stories move between the tiny component and the system it enables. Design a journey that connects these scales without losing the audience.", sections: [["Begin with a recognisable application.", "Use a device, enlarged model or labelled visualisation to locate the chip and explain its role."], ["Layer the information.", "A buyer needs a clear application story; an engineer may want deeper architecture detail. Make technical depth available deliberately, using approved information."], ["Build for the next product family.", "Use replaceable content modules. Ask the responsible technical owner to verify labels, versions and claims before opening."]], ctas: [["Plan a technology experience centre", ask("experience-centers", "Semiconductor experience centre")]] },
  "immersive-pharma-marketing": { name: "How immersive technology is transforming pharma marketing", eyebrow: "Industry guide", title: "Make complex learning experiential.", intro: "Immersive formats can help communicate relationships, scale and scientific concepts. Start with an approved educational objective and the needs of the intended audience.", sections: [["Define the learning outcome.", "Use spatial visuals where they clarify a concept that is difficult to show on a flat panel. Have the responsible reviewers approve script, labels and imagery."], ["Give people different ways to view.", "A guided screen version can serve groups and visitors who prefer not to use a headset. Morph's AstraZeneca VR film illustrates the immersive format."], ["Rehearse the operating cycle.", "Allow for briefing, fitting, cleaning and returning the equipment to its opening state. Test with event staff before estimating visitor throughput."]], ctas: [["Explore immersive technology", "/interactive-applications/"]] },
};

export const contact = {
  eyebrow: "Got something in mind?",
  title: "Let’s make what’s next",
  lede: "A film, an immersive space, an intelligent application — or something that hasn’t quite been defined yet. Tell us what you want to create and let’s find the right approach.",
  where: "Bengaluru, India. Presence in the UAE. Working worldwide.",
};

export const media = {
  eyebrow: "Illuminum by Morph / Displays",
  title: "Every surface has a story",
  lede: "Modular LED displays for retail, exhibition spaces and architecture. Match the display to the environment, closest viewer, content and installation requirements.",
  formats: [
    ["Indoor LED", "For controlled indoor environments, with pitch and configuration selected for the viewing distance."],
    ["Outdoor LED", "For external environments requiring suitable brightness, weather protection and maintenance access."],
    ["Custom LED", "Display configurations developed around the space and creative requirement."],
    ["Transparent LED", "Display solutions designed for applications where transparency is part of the experience."],
    ["Flexible LED", "Modules suited to curved or non-standard display surfaces, subject to specification."],
    ["GOB LED", "Display formats using glue-on-board protection, selected according to the installation brief."],
  ] as [string, string][],
  choose: "Consider pixel pitch, closest viewing distance, ambient lighting, mounting, weather exposure and service access.",
  closing: { title: "Make your space impossible to overlook", cta: ["Discuss a display", "/contact/?project=LED%20display"] as Link },
};

export const warranty = {
  eyebrow: "Illuminum by Morph / Support",
  title: "Built to perform. Supported beyond day one",
  lede: "Morph’s in-house technical team supports LED installations from commissioning through maintenance and repair.",
  items: [
    ["Quality from the start.", "Careful selection, assembly and testing support the reliability of the display system."],
    ["Technical support in-house.", "Our service team brings engineering expertise and field support to ongoing maintenance and issue resolution."],
    ["Keep the display running.", "Proactive inspections and chip-level repair capabilities help reduce disruption and address issues at the component level where applicable."],
    ["Monitor. Maintain. Respond.", "Real-time cloud monitoring provides oversight of supported installations and helps identify potential concerns."],
  ] as [string, string][],
  request: "Share the installation location, product details and a description of the issue so the team can assess the next step.",
};

export const illuminum = {
  eyebrow: "Morph / Illuminum",
  title: "Light changes everything",
  lede: "Illuminum brings moving imagery to façades, storefronts and public spaces. Morph connects the creative idea, content and display engineering to make each surface an experience.",
  elements: [
    ["Concept", "Define what the space should communicate and how people encounter it."],
    ["Media", "Select display formats and configurations that suit the location, viewing distance and architecture."],
    ["Content", "Create visual narratives that work on the selected surface, from subtle motion to large-scale digital storytelling."],
  ] as [string, string][],
  places: ["Storefronts", "Building façades", "Digital out-of-home media", "Art installations", "Innovation centres", "Engagement experiences", "Office spaces", "Events", "Shopping malls", "Airports", "Bus terminals", "Railway stations"],
  design: "Content, physical form and display technology should be considered together from the first concept, so the installation works as a complete experience.",
  closing: { title: "Make the surface speak", cta: ["Discuss an Illuminum installation", "/contact/?project=Illuminum"] as Link },
};

export const uae = {
  eyebrow: "Morph / Dubai",
  title: "Global imagination. Local presence",
  lede: "Films, interactive technology and immersive experiences for brands, enterprises and events across the UAE and Saudi Arabia.",
  create: [
    ["Virtual experiences", "Interactive and immersive digital environments that give audiences new ways to explore."],
    ["Content creation", "Films and digital content designed around the brand story and audience."],
    ["Experience centres & zones", "Technology-enabled spaces built around a meaningful visitor journey."],
    ["Event experiences", "Spatial experiences, media and interactive installations for live events."],
  ] as [string, string][],
  closing: "Let’s create something here",
};

export const aero = {
  eyebrow: "Morph / Exhibitions",
  title: "A pavilion should start a conversation",
  lede: "We integrate exhibition design, original film, interactive displays and in-house fabrication for air shows and industry events.",
  plan: "For complex pavilions, Morph recommends starting 12–18 weeks ahead.",
  bring: ["Digital brochures and catalogues", "3D, live-action and AI-driven films", "Holographic and anamorphic content", "Touch walls and smart tables", "Gamified experiences", "VR, AR and MR", "2D-to-3D stereoscopic conversion", "Custom installations and fabrication"],
  beyond: [
    ["Information", "Digital materials can support follow-up alongside printed information."],
    ["Engagement", "Interactive stations can support longer demonstrations than passive panels."],
    ["Product explanation", "Object recognition, spatial media and 3D content make features easier to explore."],
    ["Lead capture", "An appropriately consented digital route can connect the interaction to follow-up."],
    ["After the show", "Content and software may be adapted for future events where rights and technical formats permit."],
    ["Planning", "Custom fabrication, original media and interactive systems need adequate development and rehearsal time."],
  ] as [string, string][],
  faq: [
    ["Can you provide a complete pavilion?", "Yes. We bring together spatial design, original content, interactive technology, fabrication and installation."],
    ["When should we start?", "For complex exhibitions with custom builds, plan 12–18 weeks ahead as a working recommendation, subject to scope and venue requirements."],
    ["Can you make full-scale exhibition replicas?", "Morph's workshop has experience with full-scale replicas and cockpit mock-ups for display and interactive experiences."],
    ["What will it cost?", "The final estimate depends on area, technical scope, fabrication, content, logistics and venue requirements."],
  ] as [string, string][],
  closing: { title: "Give the audience something to remember", cta: ["Discuss your exhibition", ask("experience-centers", "Air show")] as Link },
};

export const nav: Link[] = [
  ["Work", "/case-studies/"],
  ["Services", "/services/"],
  ["Studio", "/about/"],
  ["Emerging Tech", "/emerging-technologies/"],
  ["Insights", "/insights/"],
];

export const footer = {
  title: "Creating What’s NXT+",
  company: "Morph Digital Solutions",
  line: "Creative technology. Filmmaking. Experience engineering.",
  where: "Bengaluru, India — working worldwide.",
  columns: [
    ["Services", [["Films & AI", "/ai-film-production/"], ["Immersive Experience Centres & Events", "/experience-centers/"], ["Digital & AI Technology", "/interactive-applications/"]]],
    ["Company", [["Studio", "/about/"], ["Work", "/case-studies/"], ["Emerging Tech", "/emerging-technologies/"], ["Insights", "/insights/"], ["Contact", "/contact/"]]],
    ["Specialist pages", [["LED catalogue", "/media/"], ["Warranty & support", "/warranty/"], ["Illuminum", "/concept/"], ["Morph UAE", "/uae/"], ["Air show experiences", "/aero-show-experience/"]]],
  ] as [string, Link[]][],
  socials: [["LinkedIn", "https://www.linkedin.com/company/getmorph/"], ["YouTube", "https://www.youtube.com/@illuminum_media"], ["Instagram", "https://www.instagram.com/morph.digital.solutions/"]] as Link[],
};

// Home page copy for the Zephyr layout (Morph_Zephyr_Website_Content.pdf).
export const homeZ = {
  kicker: "Your creative technology partner",
  title: "Creative thinking. Real-world impact.",
  lede: "We combine storytelling, immersive experiences and emerging technology to help ambitious brands communicate, connect and create what’s next.",
  row: ["AI Filmmaking", "Immersive Experiences", "Creative Technology"],
  about: {
    label: "About the studio",
    title: "An integrated approach to extraordinary experiences.",
    body: "We are a creative technology company helping brands unlock new possibilities through filmmaking, experience engineering and intelligent digital solutions.",
    more: "Our strength lies in bringing creative and technical expertise together, transforming ideas into experiences that inspire and engage.",
    stats: [["2009", "Established"], ["1,000+", "Projects delivered"], ["100+", "Brands worldwide"]] as [string, string][],
  },
  clients: { label: "Clients", title: "Trusted by ambitious brands.", body: "Working with global enterprises and forward-thinking organisations to bring meaningful ideas to life." },
  portfolio: {
    label: "Our portfolio",
    title: "Ideas transformed. Experiences delivered.",
    body: "A selection of projects where creativity, innovation and technology come together.",
    items: [
      ["wipro-silicon-valley-innovation-centre", "Wipro", "Enterprise Innovation Centre"],
      ["baxter-experiences", "Baxter", "Healthcare Experience Centre"],
      ["etihad-etihad-guest", "Etihad", "Etihad Guest, UAE"],
    ] as [string, string, string][],
    cta: ["Explore all projects", "/case-studies/"] as Link,
  },
  services: {
    label: "What we do",
    title: "Expertise that connects creativity and technology.",
    items: [
      ["Films & AI Filmmaking", "Compelling visual storytelling that combines cinematic craftsmanship with the possibilities of artificial intelligence.", ["Corporate films", "Generative AI films", "Traditional filmmaking", "Hybrid production", "Animation"]],
      ["Immersive Experiences & Events", "Engaging physical and digital environments designed to transform how audiences discover, interact and experience brands.", ["Experience centres", "Innovation centres", "Immersive installations", "Exhibitions & events", "Turnkey execution"]],
      ["Digital & AI Technology", "Intelligent technology solutions designed to create more interactive, intuitive and engaging experiences.", ["AI applications", "Extended reality", "Interactive installations", "Digital twins", "Simulations"]],
    ] as [string, string, string[]][],
    cta: ["Explore our services", "/services/"] as Link,
  },
  engagement: {
    label: "Built around your requirements",
    title: "The right expertise for every ambition.",
    items: [
      ["Project-based", "Specialised creative or technology solutions for a defined requirement."],
      ["Integrated solutions", "Multiple disciplines working together on a unified experience."],
      ["End-to-end execution", "Complete project delivery from research and conceptualisation to implementation."],
    ] as [string, string][],
    cta: ["Discuss your project", "/contact/"] as Link,
  },
  process: {
    label: "Our process",
    title: "From possibility to progress.",
    steps: [
      ["Discover", "We understand your business, objectives, audience and challenges."],
      ["Strategise", "We establish a clear creative and technical roadmap aligned with your goals."],
      ["Create", "We develop concepts, visual experiences, content and technology solutions."],
      ["Deliver", "We integrate, test and execute the experience with attention to every detail."],
    ] as [string, string][],
  },
  why: {
    label: "Why Morph?",
    title: "Better together. Stronger by design.",
    points: ["Multidisciplinary expertise", "Creative and technical integration", "End-to-end project execution", "Emerging technology capabilities", "Global project experience"],
    body: "One team bringing together the expertise needed to transform complex ideas into compelling experiences.",
  },
  tech: {
    label: "Future-ready capabilities",
    title: "Exploring technology. Expanding possibilities.",
    body: "We leverage emerging technologies to develop new ways for businesses to communicate, engage and innovate.",
    items: ["Generative AI", "Spatial Computing", "AI Filmmaking", "Digital Twins", "Conversational AI", "Gesture Recognition", "Computer Vision", "Projection Mapping", "Advanced LED Displays", "AI Digital Humans", "Simulation & Gamification", "Real-time 3D & XR"],
    cta: ["Explore our technology", "/emerging-technologies/"] as Link,
  },
  faq: {
    label: "Frequently asked questions",
    title: "Everything you need to know.",
    items: [
      ["What services does Morph offer?", "We specialise in filmmaking, immersive experiences and AI-powered digital technologies."],
      ["Do you provide complete project execution?", "Yes. We bring together strategy, design, content, technology and implementation."],
      ["Do you work with international clients?", "Yes. Based in Bengaluru, we work with brands and enterprises worldwide."],
      ["How much does a project cost?", "Project requirements, scope and technical complexity determine the investment. We can discuss a tailored proposal based on your brief."],
    ] as [string, string][],
  },
  insights: {
    label: "Ideas & perspectives",
    title: "Exploring the future of experiences.",
    body: "Discover new perspectives on creative technology, filmmaking, artificial intelligence and experience engineering.",
    cta: ["Read our insights", "/insights/"] as Link,
  },
  closing: {
    label: "Let’s work together",
    title: "Your vision. Our expertise.",
    body: "Let’s create something meaningful. Tell us about your next project and discover what we can achieve together.",
    cta: ["Start a conversation", "/contact/"] as Link,
  },
};
