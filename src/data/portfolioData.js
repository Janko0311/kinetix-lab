export const portfolioProjects = [
  {
    id: 'hk-spatial-mortgage-pro',
    title: 'HK Spatial Mortgage Pro',
    summary:
      'A 3D spatial DeFi dashboard on Sepolia for simulating Hong Kong mortgage underwriting, ETH collateral vaults, and real-time risk stress testing.',
    stack: ['React Three Fiber', 'Solidity V2', 'ethers.js', 'Spatial UI'],
    highlights: [
      'Built an interactive 3D Hong Kong hologram map synced with live LTV/DSR underwriting',
      'Engineered a Sepolia smart contract handling ETH collateral, simulated HKD loans, and liquidations',
      'Designed real-time rate stress previews (+100/+200 bps) and on-chain transaction receipts',
    ],
    cta: {
      label: 'Try Me',
      href: 'https://hk-spatial-mortgage-pro.vercel.app',
      variant: 'primary',
    },
  },
  {
    id: 'visionshield',
    title: 'VisionShield',
    summary:
      'An assistive navigation and fire-rescue alert system pairing Raspberry Pi ultrasonic sensing with a millisecond-responsive web dashboard.',
    stack: ['Raspberry Pi', 'Ultrasonic Radar', 'Dashboard Systems', 'Real-Time Logic'],
    highlights: [
      'Built real-time obstacle and hazard detection for visually impaired users and rescue teams',
      'Streamed live hardware sensor telemetry to a low-latency web monitoring interface',
      'Designed clear audio-visual feedback for high-stress emergency usability',
    ],
    cta: {
      label: 'Learn More',
      href: '/PDF/VisionShield_project.pdf',
      variant: 'secondary',
    },
  },
  {
    id: 'ecampus-redesign',
    title: 'E-Campus Redesign',
    summary:
      'A unified HSUHK student hub unifying Moodle, class timetables, graduation progress, and scholarships into a clean glassmorphic workspace.',
    stack: ['UI/UX', 'Glassmorphism', 'Modular Systems', 'Frontend Architecture'],
    highlights: [
      'Consolidated fragmented academic tools into a single scannable student dashboard',
      'Streamlined workflows for timetables, credit tracking, exchange programs, and awards',
      'Built a responsive, high-clarity interface system tailored for daily student use',
    ],
    cta: {
      label: 'Try Me',
      href: 'https://studenthubhsuhk.vercel.app/HSUStudentHub.html',
      variant: 'primary',
    },
  },
];

export const activeClientBuilds = [
  {
    id: 'aiesec-hsuhk',
    meta: 'CLIENT_01 // ORGANIZATION WEB',
    status: 'IN PROGRESS',
    title: 'AIESEC in HSUHK',
    description:
      "Designing and building the official recruitment and exchange portal for AIESEC's HSUHK chapter—unifying global exchange programs, student stories, and streamlined application flows into a modern, responsive web hub.",
    tags: ['Brand Web', 'UI/UX Design', 'In Development'],
    image: '/images/aiesec-hsuhk.jpg',
    imageAlt: 'Laptop screen showing the AIESEC in HSUHK recruitment portal homepage',
    overview: [
      {
        label: 'Scope',
        value: 'Official recruitment and exchange portal for AIESEC in HSUHK',
      },
      {
        label: 'Covers',
        value: 'Global exchange programs, student stories, and streamlined application flows',
      },
      {
        label: 'Build',
        value: 'A modern, responsive web hub with a cohesive chapter brand presence',
      },
    ],
    footnote: 'Active build on localhost — public preview launching soon.',
  },
  {
    id: 'ferryman-of-time',
    meta: 'CLIENT_02 // INTERACTIVE 3D & HEALTH',
    status: 'IN PROGRESS',
    title: 'The Ferryman of Time (光阴渡口)',
    description:
      'A poetic 3D web game being built for elderly motor-coordination assessment. Players row a lantern-lit boat through starry memories using three simple keys while the system silently tracks bilateral coordination and reaction metrics in the background.',
    tags: ['Three.js / WebGL', 'Interactive Audio', 'Cognitive Metrics'],
    image: '/images/ferryman-of-time.jpg',
    imageAlt: 'Laptop screen showing a lantern-lit boat scene from The Ferryman of Time 3D web game',
    overview: [
      {
        label: 'Purpose',
        value: 'Elderly motor-coordination assessment',
      },
      {
        label: 'Gameplay',
        value: 'Row a lantern-lit boat through starry memories using three simple keys',
      },
      {
        label: 'Telemetry',
        value: 'Silent background tracking of bilateral coordination and reaction metrics',
      },
    ],
    footnote: 'Active build on localhost — public preview launching soon.',
  },
];

export const capabilities = [
  {
    title: 'Interactive Web Experiences',
    description:
      'Landing pages, storytelling interfaces, and immersive frontend builds that balance motion, clarity, and performance.',
  },
  {
    title: 'AI Automation & Internal Tools',
    description:
      'Workflow-oriented tools that reduce manual repetition, structure information clearly, and support practical business tasks.',
  },
  {
    title: 'Full-Stack MVP Development',
    description:
      'Lean product prototypes and technical foundations for ideas that need to move from concept to something real and testable.',
  },
];

export const storyMilestones = [
  {
    id: 'hsuhk',
    label: '01 TAKEOFF: HKG (HSUHK)',
    title: 'Building a technical foundation at HSUHK',
    body:
      'Janko Cheng is studying BSc Applied Computing at HSUHK with a GPA of 3.67, while ranking in the Honours Academy top 2–3%. This stage shaped his approach to systems thinking, product logic, and disciplined execution.',
  },
  {
    id: 'concordia',
    label: '02 CRUISING: YUL (Concordia Exchange)',
    title: 'Expanding perspective through Concordia University',
    body:
      'The Montreal exchange in Winter 2026 represents more than an academic milestone. It reflects a willingness to step into new environments, broaden technical perspective, and connect computing with a more global view of product and design.',
  },
  {
    id: 'kinetix-lab',
    label: '03 LANDING: Kinetix Lab',
    title: 'Starting Kinetix Lab as a first entrepreneurial step',
    body:
      'Kinetix Lab is Janko’s solo studio for interactive websites, AI automations, and MVP builds. It is both a creative outlet and a serious step toward taking ownership of the work he wants to create.',
  },
];

export const siteMeta = {
  brand: 'Kinetix Lab',
  founder: 'Janko Cheng',
  email: 'jankocheng0311@gmail.com',
  heroTitle: 'Interactive websites, AI automations, and full-stack MVPs.',
  heroSubtitle:
    'Built by Janko Cheng through Kinetix Lab — a solo studio for founders, teams, and ambitious ideas that need polished execution.',
  heroSupporting:
    'From immersive frontend experiences to practical product systems, the goal is simple: build digital work that feels sharp, intentional, and credible.',
};
