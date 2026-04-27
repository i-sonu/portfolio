export type ProjectStatus = "ongoing" | "in-progress" | "completed";

export type ProjectItem = {
  id: number;
  title: string;
  tag: string;
  shortDescription: string;
  fullDescription: string;
  techStack: string[];
  imageSrc: string;
  href: string | null;
  ctaLabel: string | null;
  status: ProjectStatus;
  /** Fallback hue when image is missing. */
  fallbackHue: "deep-blue" | "deep-purple" | "warm-amber" | "steel";
  /** Initials drawn on the fallback tile. */
  initials: string;
};

export const projects: ProjectItem[] = [
  {
    id: 1,
    title: "Project Mira",
    tag: "Autonomous Underwater Vehicle",
    shortDescription:
      "ROS2-based perception and navigation for a Level-3 AUV competing internationally.",
    fullDescription:
      "Developing ROS2-based perception and navigation pipelines for a Level-3 autonomous underwater vehicle competing in SAUVC and the TAC Challenge in Norway. Built perception and control nodes that detect and autonomously approach underwater targets using a custom-trained YOLOv11 model. Trained and evaluated the detection model on a custom underwater dataset for docking platform recognition. Built with the Dreadnought Robotics team at VIT Chennai.",
    techStack: ["Python", "ROS2", "OpenCV", "C++", "YOLOv11"],
    imageSrc: "/images/mira.jpg",
    href: "https://github.com/Dreadnought-Robotics/mira",
    ctaLabel: "View on GitHub",
    status: "ongoing",
    fallbackHue: "deep-blue",
    initials: "MR",
  },
  {
    id: 2,
    title: "Project Argo",
    tag: "AUV Built From Scratch",
    shortDescription:
      "Team-built autonomous underwater vehicle for Robofest Gujarat 2024.",
    fullDescription:
      "Collaborated within Dreadnought Robotics to design and build an autonomous underwater vehicle from the ground up for the Robofest Gujarat competition. Qualified through Round 2. Contributions spanned hardware integration and the onboard software stack.",
    techStack: ["Hardware Integration", "Embedded Software", "Team Engineering"],
    imageSrc: "/images/argo.jpg",
    href: null,
    ctaLabel: null,
    status: "completed",
    fallbackHue: "deep-blue",
    initials: "AR",
  },
  {
    id: 3,
    title: "Facial Recognition Attendance",
    tag: "Computer Vision · IEEE Paper",
    shortDescription:
      "Standalone attendance system with proxy detection. Presented at an IEEE conference.",
    fullDescription:
      "First deployed as a standalone embedded system on an NVIDIA Jetson Nano with a dedicated webcam, optimized for low-latency on-device inference. Re-architected as a laptop-based application for faculty use, with manual and bulk student registration. The proxy-detection layer identifies impersonation attempts and logs both timestamp and a captured image of the offender. Excel export integrates with existing institutional workflows. Authored and presented an IEEE conference paper based on the system.",
    techStack: ["Python", "OpenCV", "Jetson Nano", "Face Recognition"],
    imageSrc: "/images/facial-recognition.jpg",
    href: "https://drive.google.com/drive/folders/1zs43qqb2IVL2Tg8s7GkyA0urUzWS3pvi?usp=sharing",
    ctaLabel: "View Files",
    status: "completed",
    fallbackHue: "deep-purple",
    initials: "FR",
  },
  {
    id: 4,
    title: "NFC Mouse",
    tag: "Hardware · Patent Filed",
    shortDescription:
      "A computer mouse with built-in NFC for one-tap data transfer between laptop and phone.",
    fullDescription:
      "Designed a computer mouse with built-in NFC functionality enabling one-tap data transfer between a laptop and a mobile device — the user simply taps their phone on the mouse and data transfers through it. Filed a provisional patent application for the design and underlying data-transfer mechanism.",
    techStack: ["NFC", "Hardware Design", "Embedded Systems"],
    imageSrc: "/images/nfc-mouse.jpg",
    href: "https://github.com/i-sonu/nfc-mouse",
    ctaLabel: "View on GitHub",
    status: "completed",
    fallbackHue: "warm-amber",
    initials: "NM",
  },
  {
    id: 5,
    title: "Line-Following Maze Solver",
    tag: "Robotics · IIT Bombay",
    shortDescription:
      "Maze-solving LFR built for Meshmerize, IIT Bombay. Extended into a home-automation bot.",
    fullDescription:
      "Built a line-following maze-solver robot for the Meshmerize competition at IIT Bombay. Extended the platform into an autonomous home-automation bot that traverses tape paths to each room and uses motion and sound sensors to detect human presence — switching off lights in unoccupied rooms.",
    techStack: ["Embedded C", "Microcontrollers", "IR Sensors", "PIR & Sound Sensors"],
    imageSrc: "/images/lfr.jpg",
    href: "https://github.com/i-sonu/lfr-room-electricity-manager",
    ctaLabel: "View on GitHub",
    status: "completed",
    fallbackHue: "steel",
    initials: "LF",
  },
  {
    id: 6,
    title: "ArUco VR Experience",
    tag: "Computer Vision · In Progress",
    shortDescription:
      "Simulating VR from a single camera using ArUco markers — no headset required.",
    fullDescription:
      "An exploration into low-cost VR. Using ArUco fiducial markers for camera pose estimation, the system simulates a virtual reality experience from any standard camera — no expensive VR headset, no external sensors. Currently in early development.",
    techStack: ["Python", "OpenCV", "ArUco", "Pose Estimation"],
    // No real image yet — fallback (deep purple + "AV" mono initials) renders.
    // Drop a JPG at /public/images/aruco-placeholder.jpg and set this path to enable it.
    imageSrc: "",
    href: null,
    ctaLabel: null,
    status: "in-progress",
    fallbackHue: "deep-purple",
    initials: "AV",
  },
];

export const SOCIAL_LINKS = {
  github: "https://github.com/i-sonu",
  linkedin: "https://www.linkedin.com/in/adarsh-h-pillai-195aa931b/",
  email: "mailto:adarshh3000@gmail.com",
} as const;
