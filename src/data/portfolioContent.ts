export interface WorkImage {
  src: string;
  label: string;
  alt: string;
}

export interface WorkMetric {
  value: string;
  label: string;
}

export interface WorkProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  period: string;
  kind: 'primary' | 'secondary' | 'review';
  badgeLabel?: string;
  summary: string;
  problem: string;
  approach: string;
  result: string;
  metrics?: WorkMetric[];
  images: WorkImage[];
  placeholderLabel?: string;
}

export interface SkillColumn {
  category: string;
  items: string[];
}

export interface TimelineEntry {
  date: string;
  title: string;
  detail: string;
}

export const SITE_PROFILE = {
  name: 'Rohith H R Nair',
  photo: '/assets/aistudio/IMG-20261215-WA0002_1__c357677c.jpg',
  headline: 'Mechanical engineer who models, tests and builds.',
  subline: 'Composites and FEA · Ultrasonic testing training · Product prototyping',
  location: 'Hamilton, New Zealand',
  email: 'rohithhrnair@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rohith-harikumar-233795436',
  linkedinLabel: 'linkedin.com/in/rohith-harikumar-233795436',
  about:
    'I hold a Master of Engineering Practice from the University of Waikato and a mechanical engineering degree from India. My work spans composite simulation, off-road vehicle design and assistive devices. I have also completed 64 hours of Ultrasonic Testing Level II training.',
  leadership:
    'Core committee member and student volunteer, Srishti 2024 National Expo. Student member, Project Management Institute. Member, IEDC.',
  contactHeading: "Let's build something that holds up.",
};

export const WORK_PROJECTS: WorkProject[] = [
  {
    id: 'cfrp-t-joint',
    index: '01.1',
    title: 'Carbon/epoxy composite T-joint analysis',
    subtitle: "Master's project, University of Waikato",
    period: '2025–2026',
    kind: 'primary',
    summary:
      'Modelled a 10-layer woven (0/90) CFRP T-joint in SolidWorks and ANSYS Workbench/ACP, benchmarked against experimental stiffness and sideways transverse loading.',
    problem:
      'T-joints such as the B-pillar to rocker connection in cars carry heavy and complex loads.',
    approach:
      'Modelled a 10-layer woven (0/90) CFRP T-joint in SolidWorks and ANSYS Workbench/ACP, used the Hashin failure criterion, ran a mesh study from 7.0 to 2.0 mm (3.0 mm chosen), and compared the model with experimental data.',
    result:
      'Global stiffness within 5.2% of experiment; local stress and strain differed by about 14–30%. Under a 4043 N sideways load, peak deformation rose from 0.048 mm to 0.79 mm, showing much greater sensitivity to transverse loading.',
    metrics: [
      { value: '5.2%', label: 'stiffness error' },
      { value: '4043 N', label: 'load' },
      { value: '~16×', label: 'more deflection sideways' },
    ],
    images: [
      {
        src: '/assets/aistudio/tjoint-von-mises-stress_82ebef28.png',
        label: 'tjoint-von-mises-stress.png (in-plane load)',
        alt: 'ANSYS Static Structural equivalent von-Mises stress contour plot on a 10-layer woven CFRP T-joint under in-plane load',
      },
      {
        src: '/assets/aistudio/tjoint-sideways-deformation_434e13f1.png',
        label: 'tjoint-sideways-deformation.png',
        alt: 'ANSYS Static Structural total deformation plot showing 0.79 mm peak displacement under sideways loading on the T-joint',
      },
      {
        src: '/assets/aistudio/tjoint-strain_85ff13ef.png',
        label: 'tjoint-strain.png',
        alt: 'ANSYS Static Structural equivalent elastic strain plot across the composite T-joint base and fillet regions',
      },
    ],
  },
  {
    id: 'assistive-leg',
    index: '01.2',
    title: 'Assistive leg for injured persons',
    subtitle: 'Team of four, Saintgits College',
    period: '2023–2024',
    kind: 'primary',
    summary:
      'Gait-synchronized assistive leg prototype designed in Autodesk Fusion 360 using an MPU6050 sensor and Arduino-driven servo actuation.',
    problem:
      'Give people with leg fractures support and mobility beyond crutches.',
    approach:
      'Designed in Autodesk Fusion 360. An MPU6050 sensor reads gait from the healthy leg and an Arduino drives servo motors on the assistive leg.',
    result:
      'Working prototype. 1st Prize, Best Departmental Project, Srishti 2024.',
    images: [
      {
        src: '/assets/aistudio/assistive-leg-prototype_7e2593f4.png',
        label: 'assistive-leg-prototype.png',
        alt: '3D printed assistive leg prototype showing hinged joint, straps, servo motor mount, and wiring',
      },
      {
        src: '/assets/aistudio/assistive-leg-test-rig_bc6609de.png',
        label: 'assistive-leg-test-rig.png',
        alt: 'Wooden bench test rig suspending mannequin legs fitted with the assistive leg prototype, MPU6050 sensor, and Arduino controller',
      },
    ],
  },
  {
    id: 'visually-impaired-hat',
    index: '01.3',
    title: 'Face recognition and traffic light detection for the visually impaired',
    subtitle: 'Wearable assistive hat',
    period: 'NodeMCU & Embedded IoT',
    kind: 'primary',
    summary:
      'A wearable, cost-effective guidance hat integrating real-time camera face recognition, master–slave Wi-Fi traffic light detection, ultrasonic obstacle alerts, and Telegram GPS emergency location tracking.',
    problem:
      'Despite existing aids such as white canes and guide dogs, visually impaired individuals still rely on others to navigate traffic signals and cross roads safely.',
    approach:
      'Built a wearable hat around a NodeMCU V3 LoLin controller regulated by a 7805 supply. Paired a master–slave Wi-Fi traffic light unit with a buzzer alert, integrated a camera module for known-person vs. intruder face recognition, added an ultrasonic sensor with voice record/speaker alerts, and wired an emergency GPS switch reporting coordinates to a Telegram bot.',
    result:
      'Demonstrated working traffic signal buzzer detection, real-time face recognition distinguishing known individuals from intruders, serial-verified ultrasonic obstacle distance alerts, and live Telegram coordinate tracking on the wearable prototype.',
    images: [
      {
        src: '/assets/aistudio/DOC-20261215-WA0003_4_2d1a0f76.jpg',
        label: 'System block diagram (Fig. 1)',
        alt: 'Block diagram showing master-slave Wi-Fi NodeMCU traffic light link, camera module, ultrasonic sensor, voice record module, speaker, GPS module, and Telegram bot',
      },
      {
        src: '/assets/aistudio/DOC-20261215-WA0003_5_be72e50a.jpg',
        label: 'Traffic light & hat circuit diagrams (Figs. 2–3)',
        alt: 'Schematic circuit diagrams for the traffic light section and wearable hat section built around NodeMCU V3 LoLin and 7805 voltage regulators',
      },
      {
        src: '/assets/aistudio/DOC-20261215-WA0003_7_b933ae98.jpg',
        label: 'Hat section control flowchart (Fig. 5)',
        alt: 'Control algorithm flowchart covering camera face recognition, ultrasonic voice alert, GPS Telegram emergency alert, and Wi-Fi traffic light detection',
      },
    ],
  },
  {
    id: 'sae-baja',
    index: '01.4',
    title: 'SAE BAJA off-road buggy',
    subtitle: 'Multidisciplinary team',
    period: '2022–2023',
    kind: 'secondary',
    summary:
      "Designed and built an off-road vehicle in a multidisciplinary team. Competed in the mBAJA physical round at NATRAX, Pithampur (February 2023). Team received the Organizer's Choice Award.",
    problem:
      'Design and build an off-road vehicle in a multidisciplinary team capable of competing in the mBAJA physical round.',
    approach:
      'Designed and built an off-road vehicle in a multidisciplinary team and competed in the mBAJA physical round at NATRAX, Pithampur (February 2023).',
    result:
      "Completed the mBAJA physical round at NATRAX, Pithampur (February 2023). Team received the Organizer's Choice Award.",
    images: [],
    placeholderLabel: 'SAE BAJA off-road buggy — mBAJA physical round, NATRAX, Pithampur (Feb 2023)',
  },
  {
    id: 'railway-wheel-review',
    index: '01.5',
    title: 'Literature review: railway wheel tread damage',
    subtitle: 'Review of published research',
    period: '2023',
    kind: 'review',
    badgeLabel: 'Review of published research',
    summary:
      'Studied how wheel tread damage, speed and track stiffness affect wheel–rail impact loads and wheelset fatigue, and why this supports condition-based maintenance.',
    problem:
      'Understand how wheel tread damage, operating speed and track stiffness interact to drive wheel–rail impact loads and wheelset fatigue.',
    approach:
      'Reviewed published research examining wheel tread defects, speed variations and track stiffness effects on wheel–rail impact loading and fatigue life.',
    result:
      'Synthesized how impact load growth from tread damage reinforces the case for condition-based maintenance.',
    images: [],
  },
];

export const SKILL_COLUMNS: SkillColumn[] = [
  {
    category: 'Simulation',
    items: ['ANSYS Workbench', 'ANSYS ACP', 'FEA', 'Mesh convergence', 'Composite analysis'],
  },
  {
    category: 'Design',
    items: ['SolidWorks', 'AutoCAD', 'Fusion 360', 'Technical drawing'],
  },
  {
    category: 'Build',
    items: ['Rapid prototyping', '3D printing', 'Arduino-based prototype'],
  },
  {
    category: 'Inspection',
    items: ['Ultrasonic testing', 'Weld and flaw inspection'],
  },
  {
    category: 'Languages',
    items: ['English', 'Malayalam', 'Hindi', 'Tamil'],
  },
];

export type PortfolioSectionKey = 'profile' | 'works' | 'certificates' | 'activities';

export type WorkCategory = 'all' | 'simulation' | 'prototyping' | 'vehicle-research';

export interface CertificateImage {
  src: string;
  caption: string;
  alt: string;
}

export interface CertificateEntry {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: 'Degree & NDT' | 'Award' | 'Workshop & Expo';
  credentialNote: string;
  image?: CertificateImage;
}

export interface ActivityPhoto {
  src: string;
  caption: string;
  alt: string;
  fit?: 'cover' | 'contain';
}

export interface ActivityEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  category: string;
  summary: string;
  images?: ActivityPhoto[];
}

export const WORK_PROJECTS_BY_CATEGORY: Record<string, WorkCategory> = {
  'cfrp-t-joint': 'simulation',
  'assistive-leg': 'prototyping',
  'visually-impaired-hat': 'prototyping',
  'sae-baja': 'vehicle-research',
  'railway-wheel-review': 'vehicle-research',
};

export const EDUCATION_ENTRIES: TimelineEntry[] = [
  {
    date: '2025–2026',
    title: 'Master of Engineering Practice (Mechanical)',
    detail: 'University of Waikato · Hamilton, New Zealand',
  },
  {
    date: '2020–2024',
    title: 'B.Tech Mechanical Engineering (First Class)',
    detail: 'APJ Abdul Kalam Technological University, Saintgits College of Engineering',
  },
];

export const CERTIFICATES: CertificateEntry[] = [
  {
    id: 'btech-degree-cert',
    title: 'Provisional Degree Certificate — B.Tech Mechanical Engineering',
    issuer: 'Saintgits College of Engineering (Autonomous) · APJAKTU',
    date: '11 July 2024',
    category: 'Degree & NDT',
    credentialNote: 'Graduated May 2024 · CGPA 7.66 / 10 (First Class)',
    image: {
      src: '/assets/aistudio/degree_1__1a1745dd.jpg',
      caption: 'Provisional Degree Certificate — B.Tech Mechanical Engineering (First Class, CGPA 7.66)',
      alt: 'Provisional Degree Certificate issued to Rohith H R Nair by Saintgits College of Engineering for Bachelor of Technology in Mechanical Engineering with CGPA 7.66 First Class',
    },
  },
  {
    id: 'sae-mbaja-award',
    title: "BAJA SAEINDIA 2023 Physical Round & Organizer's Choice Award",
    issuer: 'SAEINDIA · NATRAX Facility, Pithampur, Madhya Pradesh',
    date: '15–18 Feb 2023',
    category: 'Award',
    credentialNote: 'Phase 3 mBAJA Physical Round representing Saintgits College of Engineering',
    image: {
      src: '/assets/aistudio/IMG-20261213-WA0021_1__8aaa975b.jpg',
      caption: 'Certificate of Participation — Physical Round (Phase 3) mBAJA, BAJA SAEINDIA 2023',
      alt: 'BAJA SAEINDIA 2023 Certificate of Participation awarded to Rohith H R Nair at NATRAX Pithampur',
    },
  },
  {
    id: 'ktu-ketcon-expo',
    title: 'Project Expo — TechFest & KETCON 2024',
    issuer: 'APJ Abdul Kalam Technological University · Ahalia School of Engineering, Palakkad',
    date: '16–18 Feb 2024',
    category: 'Workshop & Expo',
    credentialNote: 'Certificate of Participation in inter-collegiate Project Expo competition',
    image: {
      src: '/assets/aistudio/IMG-20261213-WA0019_1__b6ebe3af.jpg',
      caption: 'Certificate of Participation — KTU TechFest & KETCON 2024 Project Expo',
      alt: 'APJ Abdul Kalam Technological University TechFest and KETCON 2024 Certificate of Participation for Project Expo issued to Rohith H R Nair',
    },
  },
  {
    id: 'nit-calicut-3dp',
    title: '3D Printing and Additive Manufacturing Training',
    issuer: 'Ragam 2023 Workshop Series · NIT Calicut',
    date: '10 Mar 2023',
    category: 'Workshop & Expo',
    credentialNote: 'Certificate of Training covering additive manufacturing workflow and rapid prototyping',
    image: {
      src: '/assets/aistudio/IMG-20261213-WA0017_1__c1a9b0c2.jpg',
      caption: 'Certificate of Training — 3D Printing & Additive Manufacturing, NIT Calicut',
      alt: 'NIT Calicut Ragam 2023 Certificate of Training for 3D Printing and Additive Manufacturing workshop awarded to Rohith H R Nair',
    },
  },
  {
    id: 'ut-level-2',
    title: 'Ultrasonic Testing Level II Training (ASNT SNT-TC-1A, 2016)',
    issuer: 'NDT Technology (P) Ltd, Kottayam',
    date: 'Aug–Sep 2024',
    category: 'Degree & NDT',
    credentialNote: '64 hours intensive non-destructive testing · Weld and flaw inspection',
  },
  {
    id: 'srishti-first-prize',
    title: '1st Prize — Best Departmental Project',
    issuer: 'Srishti 2024 National Expo',
    date: '26–27 Feb 2024',
    category: 'Award',
    credentialNote: 'Awarded for the gait-synchronized assistive leg prototype (team of four)',
  },
  {
    id: 'iit-kgp-autocad',
    title: 'AutoCAD and Sketch Workshop',
    issuer: 'IIT Kharagpur (Online)',
    date: '2022–2023',
    category: 'Workshop & Expo',
    credentialNote: '2D drafting standards, engineering sketching, and CAD detailing',
  },
];

export const EXTRA_CURRICULAR_ACTIVITIES: ActivityEntry[] = [
  {
    id: 'srishti-committee',
    role: 'Core Committee Member, Student Volunteer & 1st Prize Team',
    organization: 'Srishti 2024 National Level Technical Project Exhibition',
    period: '26–27 Feb 2024',
    category: 'Event Leadership & Award',
    summary:
      'Coordinated exhibition logistics and student volunteer operations while winning Best Mechanical Engineering Project at the Srishti 2024 National Expo.',
    images: [
      {
        src: '/assets/aistudio/559962816d3f2e7de906392036c491e6_3cdbdcdd.jpg',
        caption: 'Srishti 2024 stage recognition — Best Mechanical Engineering Project',
        alt: 'Rohith H R Nair and project team receiving certificates on stage at Srishti 2024 National Level Technical Project Exhibition',
        fit: 'cover',
      },
    ],
  },
  {
    id: 'sae-baja-team',
    role: 'Vehicle Design & Fabrication Team Member (#103)',
    organization: 'SAE mBAJA Off-Road Buggy Team · Saintgits College of Engineering',
    period: '2022–2023',
    category: 'Engineering Competition',
    summary:
      "Collaborated across mechanical subsystems to build and race off-road buggy #103 at the mBAJA physical round (NATRAX, Pithampur), earning the Organizer's Choice Award.",
    images: [
      {
        src: '/assets/aistudio/b699930406feae70f3c9e7a484aae6b2_e4e7ed80.jpg',
        caption: 'SAE mBAJA off-road buggy #103 on dirt track trials',
        alt: 'SAE mBAJA off-road tubular frame buggy number 103 kicking up dust during dynamic off-road track testing',
        fit: 'cover',
      },
    ],
  },
  {
    id: 'fashion-designing',
    role: 'Costume Concept & Runway Show Performer',
    organization: 'Fashion Designing & Cultural Stage Production',
    period: 'Collegiate Cultural Events',
    category: 'Fashion Designing',
    summary:
      'Designed stage looks and walked collegiate runway productions combining garment draping, structural accessories, thematic styling, and stage choreography.',
    images: [
      {
        src: '/assets/aistudio/a8a7814ad6e60fc2339ba82b39f9833d_0d3aea71.jpg',
        caption: 'Runway presentation — black & gold draped ensemble',
        alt: 'Rohith H R Nair walking the runway in a tailored black robe with gold trim, layered collar necklace, and head wrap under stage lighting',
        fit: 'contain',
      },
      {
        src: '/assets/aistudio/8a9779a9e9065dfae1cd4b2b735b65bc_f49d0772.jpg',
        caption: 'Thematic stage showcase — body art & draped sash styling',
        alt: 'Rohith H R Nair on stage with artistic shoulder paint, white draped costume, and red sash under warm spotlight',
        fit: 'contain',
      },
      {
        src: '/assets/aistudio/c9391ea06e047a8aa7c0411fd1a38544_e72ae269.jpg',
        caption: 'Editorial runway walk — geometric facial detailing & monochrome styling',
        alt: 'Monochrome portrait of Rohith H R Nair during fashion show walk wearing patterned shirt, stole, and geometric face art',
        fit: 'contain',
      },
    ],
  },
  {
    id: 'tug-of-war',
    role: 'Emerging Player Title — International Tug of War Competition',
    organization: 'Kings Hamilton · Porkkalam 2026 (Melbourne Malayalee Federation)',
    period: '2026',
    category: 'International Sports & Award',
    summary:
      'Awarded the Emerging Player title representing Kings Hamilton at the Porkkalam 2026 International Tug of War Competition in Melbourne, alongside collegiate inter-departmental tug of war athletics.',
    images: [
      {
        src: '/assets/aistudio/IMG-20261213-WA0027_1__cb9b2f37.jpg',
        caption: 'Emerging Player trophy — Kings Hamilton, Porkkalam 2026 International Tug of War',
        alt: 'Rohith H R Nair wearing the Kings Hamilton jersey receiving the Emerging Player trophy on stage at the Porkkalam 2026 International Tug of War Competition',
        fit: 'contain',
      },
    ],
  },
  {
    id: 'convocation-2024',
    role: 'B.Tech Mechanical Engineering Convocation',
    organization: 'Saintgits College of Engineering (Autonomous) · APJ Abdul Kalam Technological University',
    period: '20 July 2024',
    category: 'Academic Milestone',
    summary:
      'Conferred First Class Bachelor of Technology in Mechanical Engineering during the 2024 Convocation Ceremony.',
    images: [
      {
        src: '/assets/aistudio/b3845ea99da7f315c179c259ed5410d8_d38b2dc4.jpg',
        caption: 'Convocation Ceremony — 20 July 2024',
        alt: 'Rohith H R Nair in graduation cap and gown receiving his B.Tech Mechanical Engineering degree folder at Saintgits College of Engineering Convocation 2024',
        fit: 'cover',
      },
    ],
  },
  {
    id: 'pmi-member',
    role: 'Student Member',
    organization: 'Project Management Institute (PMI)',
    period: 'Active Membership',
    category: 'Professional Body',
    summary:
      'Engaged with structured engineering project management practices, scheduling principles, and technical delivery frameworks.',
  },
  {
    id: 'iedc-member',
    role: 'Member',
    organization: 'Innovation and Entrepreneurship Development Centre (IEDC)',
    period: 'Undergraduate Tenure',
    category: 'Innovation & Prototyping',
    summary:
      'Participated in campus prototyping initiatives, problem-identification sprints, and multidisciplinary product ideation.',
  },
  {
    id: 'ketcon-presenter',
    role: 'Technical Project Exhibitor',
    organization: 'KTU TechFest & KETCON, Palakkad',
    period: 'Feb 2024',
    category: 'Technical Outreach',
    summary:
      'Presented functional mechanical and sensor-integrated prototype work to academic reviewers and visiting engineers.',
  },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    date: '2025–2026',
    title: 'Master of Engineering Practice (Mechanical)',
    detail: 'University of Waikato',
  },
  {
    date: 'Aug–Sep 2024',
    title: 'Ultrasonic Testing Level II training (ASNT SNT-TC-1A, 2016)',
    detail: 'NDT Technology (P) Ltd, Kottayam',
  },
  {
    date: '2020–2024',
    title: 'B.Tech Mechanical Engineering',
    detail: 'APJ Abdul Kalam Technological University, Saintgits College of Engineering, First Class',
  },
  {
    date: 'Feb 2024',
    title: 'Project Expo',
    detail: 'KTU TechFest & KETCON, Palakkad',
  },
  {
    date: 'Mar 2023',
    title: '3D Printing and Additive Manufacturing workshop',
    detail: 'NIT Calicut (Ragam 2023)',
  },
  {
    date: 'Also',
    title: 'AutoCAD and Sketch workshop',
    detail: 'IIT Kharagpur (online)',
  },
];

