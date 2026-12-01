import { portfolioAssets } from "./portfolio-assets";

export const portfolioNavigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
] as const;

export const skills = [
  {
    title: "Programming",
    icon: "code",
    items: ["Python", "Java", "C", "C++"],
  },
  {
    title: "AI & machine learning",
    icon: "brain",
    items: [
      "TensorFlow",
      "Keras",
      "PyTorch",
      "Scikit-learn",
      "XGBoost",
      "Transfer learning",
      "Deep learning",
      "Model evaluation",
      "Explainable AI",
    ],
  },
  {
    title: "Computer vision",
    icon: "eye",
    items: [
      "OpenCV",
      "YOLOv8",
      "EfficientNet",
      "MobileNet",
      "ResNet",
      "Image classification",
      "Object detection",
      "Image processing",
      "Grad-CAM",
    ],
  },
  {
    title: "Data & remote sensing",
    icon: "satellite",
    items: ["Sentinel-1 SAR", "InSAR", "Satellite data analysis", "Time-series forecasting"],
  },
  {
    title: "IoT & embedded systems",
    icon: "hardware",
    items: [
      "Arduino",
      "ESP32",
      "ESP32-CAM",
      "LoRa",
      "MPU6050",
      "ADXL345",
      "GPS",
      "Ultrasonic sensors",
    ],
  },
  {
    title: "Tools & development",
    icon: "tools",
    items: [
      "Git",
      "GitHub",
      "Google Colab",
      "Roboflow",
      "MySQL",
      "Snowflake",
      "React",
      "TypeScript",
    ],
  },
] as const;

export type ProjectIcon = "paw" | "satellite" | "vision" | "health" | "civic" | "voice";

export interface PortfolioProject {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  icon: ProjectIcon;
  metrics: { value: string; label: string }[];
  technologies: string[];
  details: string[];
  note?: string;
}

export const projects: PortfolioProject[] = [
  {
    id: "pet-ai",
    title: "PET AI: breed & individual identification",
    eyebrow: "Computer vision · deep learning",
    description:
      "A multi-part pet vision pipeline spanning breed classification, long-tail datasets, and individual dog re-identification.",
    icon: "paw",
    metrics: [
      { value: "97.10%", label: "dog test accuracy" },
      { value: "14", label: "dog breeds" },
      { value: "52", label: "cat breeds" },
    ],
    technologies: ["EfficientNetB0", "MobileNetV2", "YOLOv8", "TensorFlow", "OpenCV"],
    details: [
      "Dog breed models were evaluated on 2,830 held-out images, with weighted F1 of 0.9712.",
      "A 52-class cat breed model reached approximately 75% accuracy while accounting for long-tail class imbalance.",
      "For individual dog matching, YOLOv8 crops feed a 1,280-dimensional EfficientNetB0 embedding; cosine similarity uses a 0.90 matching threshold.",
      "Observed same-dog similarity was 0.97, compared with 0.68 for different dogs of the same breed.",
    ],
  },
  {
    id: "mine-monitoring",
    title: "Coal mine subsidence monitoring & early warning",
    eyebrow: "Smart India Hackathon 2026 · SIH26025",
    description:
      "A layered monitoring concept combining satellite change analysis, deformation forecasting, and a field sensor network.",
    icon: "satellite",
    metrics: [
      { value: "342", label: "candidate hotspots" },
      { value: "0.959", label: "R² · demo data" },
      { value: "2-node", label: "ESP32 network" },
    ],
    technologies: ["Sentinel-1", "InSAR", "XGBoost", "ESP32", "LoRa", "Isolation Forest"],
    details: [
      "Sentinel-1 GRD VV/VH change analysis flagged 342 candidate hotspots across Indian coalfields.",
      "The XGBoost forecaster uses 12 historical values to predict 5 future deformation values across 20,000 pixels from 131 Hunchun InSAR maps dated 2017–2021.",
      "On that demonstration dataset, results were R² 0.959, MAE 0.0083, and RMSE 0.0160.",
      "The proposed field layer links MPU6050, ADXL345, and GPS sensors across two ESP32 nodes over LoRa, with Warning, Danger, and Critical alerts.",
    ],
    note: "GRD change analysis identifies candidate hotspots; confirming vertical deformation requires SLC-based InSAR. Forecast metrics are from a demonstration dataset, not India-specific validation.",
  },
  {
    id: "assistive-glass",
    title: "AI smart assistive glass",
    eyebrow: "Assistive technology · embedded vision",
    description:
      "A wearable prototype that pairs on-device scene cues with nearby-obstacle sensing and audio alerts.",
    icon: "vision",
    metrics: [
      { value: "90%", label: "validation accuracy" },
      { value: "160°", label: "servo scan" },
      { value: "ESP32-CAM", label: "live stream" },
    ],
    technologies: ["Python", "YOLOv8", "OpenCV", "ESP32-CAM", "Arduino", "Ultrasonic sensors"],
    details: [
      "YOLOv8 detects everyday objects and traffic signals using a self-collected dataset.",
      "An ESP32-CAM supplies the video stream to the prototype.",
      "Ultrasonic sensing and a servo sweep scan a 160-degree field for obstacles.",
      "Audio and buzzer alerts communicate detections to the wearer.",
    ],
  },
  {
    id: "canine-skin",
    title: "Canine skin disease classification",
    eyebrow: "Computer vision · model evaluation",
    description:
      "A nine-class image classifier built with a frozen EfficientNetB0 backbone and reviewed through per-class error analysis.",
    icon: "health",
    metrics: [
      { value: "76.02%", label: "test accuracy" },
      { value: "0.75", label: "weighted F1" },
      { value: "342", label: "images · 9 classes" },
    ],
    technologies: ["EfficientNetB0", "TensorFlow", "Scikit-learn", "ROC-AUC", "Confusion matrices"],
    details: [
      "The project compares a nine-class model on a small, imbalanced image set.",
      "Per-class ROC-AUC ranged from 0.92 to 0.99 despite classes ranging from 8 to 80 samples.",
      "Confusion matrix and misclassification review traced errors to overlapping symptoms and noisy labels.",
    ],
    note: "Research prototype only; these results do not imply clinical validation or veterinary diagnosis.",
  },
  {
    id: "public-issues",
    title: "Smart public issue reporting system",
    eyebrow: "Smart India Hackathon · team leader",
    description:
      "A civic reporting concept for waste, streetlights, and potholes, supported by custom machine-learning models.",
    icon: "civic",
    metrics: [
      { value: "~85%", label: "average model accuracy" },
      { value: "Team", label: "leadership" },
      { value: "Next stage", label: "inter-department round" },
    ],
    technologies: ["Custom ML models", "Civic reporting", "Waste", "Streetlights", "Potholes"],
    details: [
      "Led a team developing a public-issue reporting workflow for waste, streetlights, and potholes.",
      "The project used custom machine-learning models with approximately 85% average accuracy.",
      "Presented solo in the inter-department round and advanced to the next stage.",
    ],
  },
  {
    id: "sign-to-voice",
    title: "Hand sign-to-voice communication device",
    eyebrow: "Embedded systems · assistive technology",
    description:
      "An Arduino and flex-sensor prototype that maps hand gestures to words and spoken output.",
    icon: "voice",
    metrics: [
      { value: "Arduino Uno", label: "controller" },
      { value: "Flex", label: "sensor input" },
      { value: "Java", label: "speech output" },
    ],
    technologies: ["Arduino Uno", "Flex sensors", "Java", "Gesture recognition", "Audio output"],
    details: [
      "Flex sensors capture hand positions for gesture recognition.",
      "Arduino firmware maps recognized gestures to words.",
      "A Java application triggers speech output for an assistive communication prototype.",
    ],
  },
];

export const education = [
  {
    degree: "B.E. Computer Science and Engineering",
    institution: "PSNA College of Engineering and Technology",
    period: "2024–2028",
    outcome: "CGPA 8.5+",
  },
  {
    degree: "Diploma in Computer Application",
    institution: "Apollo Computer Education",
    period: "2024",
    outcome: "DCA · A+ performance evaluation",
  },
];

export const awards = [
  {
    place: "01",
    result: "First prize",
    event: "XENTRIX Hackathon",
    organizer: "Prince Shri Venkateshwara College of Engineering and Technology · Chennai",
  },
  {
    place: "02",
    result: "First prize",
    event: "TECHDAY’26 Ideathon",
    organizer: "SRM MCET · AI Smart Assistive Glass",
  },
  {
    place: "03",
    result: "First prize",
    event: "KYRONIX’26 Paper Presentation",
    organizer: "SRM MCET · AI-based drone system for stampede control",
  },
  {
    place: "04",
    result: "First prize",
    event: "ZENYTH’26 Poster Presentation",
    organizer: "Thiagarajar College of Engineering · AI Smart Assistive Glass",
  },
  {
    place: "05",
    result: "Second prize",
    event: "HackFest Hackathon",
    organizer: "Mangayarkarasi College of Engineering",
  },
];

export const eventPhotos = portfolioAssets.eventPhotos;

export interface Certificate {
  id: string;
  title: string;
  provider: string;
  date: string;
  image: string;
  sourcePdf?: string;
}

export const certificates: Certificate[] = [
  {
    id: "apollo-dca",
    title: "Diploma in Computer Application",
    provider: "Apollo Computer Education",
    date: "September 2024",
    image: portfolioAssets.certificates.apolloDca,
  },
  {
    id: "apollo-performance",
    title: "DCA Performance Evaluation Examination · Grade A+",
    provider: "Apollo Computer Education",
    date: "2024",
    image: portfolioAssets.certificates.apolloPerformance,
  },
  {
    id: "microsoft-device",
    title: "Describe device-based threats and security controls",
    provider: "Microsoft",
    date: "October 31, 2025",
    image: portfolioAssets.certificates.microsoft[0] ?? "",
    sourcePdf: `${portfolioAssets.certificatePdfs.microsoft}#page=1`,
  },
  {
    id: "microsoft-application",
    title: "Describe application-based threats and how to protect against them",
    provider: "Microsoft",
    date: "October 31, 2025",
    image: portfolioAssets.certificates.microsoft[1] ?? "",
    sourcePdf: `${portfolioAssets.certificatePdfs.microsoft}#page=2`,
  },
  {
    id: "microsoft-network",
    title: "Describe network-based threats and mitigations",
    provider: "Microsoft",
    date: "October 31, 2025",
    image: portfolioAssets.certificates.microsoft[2] ?? "",
    sourcePdf: `${portfolioAssets.certificatePdfs.microsoft}#page=3`,
  },
  {
    id: "microsoft-auth",
    title: "Describe authentication and authorization in cybersecurity",
    provider: "Microsoft",
    date: "October 31, 2025",
    image: portfolioAssets.certificates.microsoft[3] ?? "",
    sourcePdf: `${portfolioAssets.certificatePdfs.microsoft}#page=4`,
  },
  {
    id: "microsoft-crypto",
    title: "Describe concepts of cryptography",
    provider: "Microsoft",
    date: "October 31, 2025",
    image: portfolioAssets.certificates.microsoft[4] ?? "",
    sourcePdf: `${portfolioAssets.certificatePdfs.microsoft}#page=5`,
  },
  {
    id: "microsoft-fundamentals",
    title: "Describe basic cybersecurity threats, attacks, and mitigations",
    provider: "Microsoft",
    date: "October 31, 2025",
    image: portfolioAssets.certificates.microsoft[5] ?? "",
    sourcePdf: `${portfolioAssets.certificatePdfs.microsoft}#page=6`,
  },
  {
    id: "microsoft-copilot",
    title: "Get started with Microsoft 365 Copilot Chat",
    provider: "Microsoft",
    date: "October 31, 2025",
    image: portfolioAssets.certificates.microsoft[6] ?? "",
    sourcePdf: `${portfolioAssets.certificatePdfs.microsoft}#page=7`,
  },
  {
    id: "microsoft-genai",
    title: "Explore Generative AI",
    provider: "Microsoft",
    date: "October 31, 2025",
    image: portfolioAssets.certificates.microsoft[7] ?? "",
    sourcePdf: `${portfolioAssets.certificatePdfs.microsoft}#page=8`,
  },
  {
    id: "aws-genai",
    title: "Introduction to Generative AI — Art of the Possible",
    provider: "AWS Training & Certification",
    date: "November 5, 2025",
    image: portfolioAssets.certificates.aws,
    sourcePdf: portfolioAssets.certificatePdfs.aws,
  },
  {
    id: "ibm-open-source",
    title: "Open Source Origin Stories: Hybrid Cloud, AI Ethics & Open Source Technologies",
    provider: "IBM SkillsBuild",
    date: "July 16, 2025",
    image: portfolioAssets.certificates.ibm,
    sourcePdf: portfolioAssets.certificatePdfs.ibm,
  },
  {
    id: "cybrary-orientation",
    title: "Cybrary Orientation",
    provider: "Cybrary",
    date: "December 7, 2025",
    image: portfolioAssets.certificates.cybraryOrientation,
    sourcePdf: `${portfolioAssets.certificatePdfs.cybrary}#page=1`,
  },
  {
    id: "cybrary-careers",
    title: "Careers in Cybersecurity",
    provider: "Cybrary",
    date: "December 7, 2025",
    image: portfolioAssets.certificates.cybraryCareers,
    sourcePdf: `${portfolioAssets.certificatePdfs.cybrary}#page=2`,
  },
  {
    id: "tata-forage",
    title: "Cybersecurity Analyst Job Simulation",
    provider: "Tata Forage",
    date: "December 15, 2025",
    image: portfolioAssets.certificates.tata,
    sourcePdf: portfolioAssets.certificatePdfs.tata,
  },
];

export const certificateGroups = [
  {
    provider: "Apollo Computer Education",
    count: 2,
    cover: portfolioAssets.certificates.apolloDca,
    label: "Diploma & evaluation",
  },
  {
    provider: "Microsoft",
    count: 8,
    cover: portfolioAssets.certificates.microsoft[0] ?? "",
    label: "Security & generative AI",
  },
  {
    provider: "AWS Training & Certification",
    count: 1,
    cover: portfolioAssets.certificates.aws,
    label: "Generative AI",
  },
  {
    provider: "IBM SkillsBuild",
    count: 1,
    cover: portfolioAssets.certificates.ibm,
    label: "Open source & hybrid cloud",
  },
  {
    provider: "Cybrary",
    count: 2,
    cover: portfolioAssets.certificates.cybraryOrientation,
    label: "Cybersecurity learning",
  },
  {
    provider: "Tata Forage",
    count: 1,
    cover: portfolioAssets.certificates.tata,
    label: "Cybersecurity job simulation",
  },
] as const;

export const additionalLearning = [
  {
    provider: "Snowflake",
    title: "Snowflake Students Program",
    detail: "Six certifications completed",
  },
  { provider: "Google Cloud", title: "Machine Learning and AI", detail: "Listed in résumé" },
  { provider: "Cisco", title: "Introduction to Cybersecurity", detail: "Listed in résumé" },
];

export const languages = ["English", "Tamil", "Telugu", "Hindi", "French"];

export const contact = {
  email: "matheshmithra2007@gmail.com",
  github: "https://github.com/mathesh200-d",
  linkedin: "https://linkedin.com/in/mathesh-mithra-m-4644a0300",
  website: "https://matheshmithra.in",
};
