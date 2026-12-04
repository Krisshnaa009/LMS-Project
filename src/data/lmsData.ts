export interface PlaylistItem {
  id: string;
  rank?: number;
  title: string;
  instructor: string;
  domain: 'Web Dev' | 'AI/ML' | 'Backend' | 'DevOps' | 'DSA' | 'Systems' | 'Frontend';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Beginner-Int';
  language: 'English' | 'Hindi';
  videosCount: number;
  durationLabel: string;
  hours: number;
  qualityScore: number;
  badge?: {
    label: string;
    icon?: string;
    variant: 'tertiary' | 'primary' | 'secondary' | 'success' | 'warning';
  };
  whyRecommended: string;
  thumbnail: string;
  progress?: number;
  tags?: string[];
}

export interface LessonItem {
  id: number;
  title: string;
  duration: string;
  durationSeconds: number;
  status: 'completed' | 'playing' | 'up-next' | 'milestone' | 'upcoming';
  progressPct?: number;
  watchedLabel?: string;
  module: string;
}

export interface NoteItem {
  id: string;
  course: string;
  modulePath: string;
  title: string;
  type: 'Video Notes' | 'Course Notes';
  timestampOrModule: string;
  summary: string;
  bodyParagraphs: string[];
  bullets: string[];
  codeLang?: string;
  codeTitle?: string;
  codeSnippet?: string;
  editedAgo: string;
  lessonNumber?: number;
}

export interface RoadmapMilestone {
  id: string;
  title: string;
  statusText: string;
  completed: boolean;
}

export interface RoadmapStage {
  stageNumber: string;
  title: string;
  description: string;
  status: 'completed' | 'active' | 'locked';
  metaRight: string;
  metaLeft: string;
  topics?: { label: string; done?: boolean; unlocked?: boolean; note?: string }[];
  linkedPlaylist?: { title: string; progressLabel: string };
}

export interface HistoryActivity {
  id: string;
  group: 'today' | 'yesterday' | 'earlier';
  type: 'video' | 'note' | 'completed' | 'milestone';
  title: string;
  badge: string;
  course: string;
  timeAgo: string;
  searchKeywords: string;
  actionLabel: 'Resume' | 'View Note';
}

export const BRAND_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBCIvXKR2PtzzoiMVZlmOIkRhlD4uA-3sjbiYfRG4fEUQYyfjaM9TgX1-9NMEnnXaDNZE03ZR8vFyScgmVBo6IaR05rnSujk2VQf1bO0iMqy0eZLHT99f19Dj4c2dZFFSN5wuv2kg55jVf51Ep8ILyWihRLrxd_VNdi9zblP2Y3O_CYk6_lKxtne7rti4fqttqcsHVd0QuSMDo_OwabsxPGPhPK-xp_zfRjklshv86p';

export const USER_AVATAR_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDyygdfxQ_j0-v-Yr6Ccwyf0Y7Hxk31VIeb4DhpXDZ1Xd4sjypBM_WxjS_fc0vU9Dn9HaG7cKBQPE1NDWI_qtIGZVB01MYfZecdXG4H3quwDtgpXPJa_q6mE8uHcdyO9JzasPJevlMSAAW4J1jCw6PsN8iBX4Sp8M_DgzudfpSsYH7hHDT115o0KQQv88eiFxSIOAiKmko3veBpUUh8h4YLdav5RNRdkHU2i9yocjw';

export const PROFILE_PORTRAIT_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBv40aydc_4nQugv8WhiWMKtjcG9d16MBxvNRDe6m9RZvBug8iGVIB5jLIqdiz5PH2mB9lFdZGc0W6qvTcK23kQjCXCD4ewMfT7PxQSUT_yXz9dMJhtu5KbFDBBdMAgEx95wbswtsZiKRgx2DaTAwQwz107NoMuIRpqk6OC9n6CI0wtlhU3v990z97cG6uFuDSphoa3eIlZg6W0K-wr45c9-vJdWFHSsVXWXam5gfw';

export const DASHBOARD_HERO_THUMB =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAf3Z_PJyAbmDQnv1GdZszYREccYx52yu7b1wCyGCVlKSwjqQ8rRrUcoBWDWfvpxs7NCz7eXVcyvJw6TQM5cgw7qSunaFEEYIJzSNH343_dN69tnqVluBF-L9Dmg0ZRw6I8HshTQbmuxAlg4784QPny-RjHD9FN0gu39nGLKYOrgl-b50r0iQzRYBSxoG1mig2dG0rYUiJi1-RTNZo6o0_SgILjxeLT_0i_9mih5ZA';

export const PLAYER_POSTER_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA8SsrvJVvGLEQUPSpN7bpfOi4Qra830hkMbv4QM1b3KmXDQRl5rUZz33biRgRfh5kk8Rvo3EHnmJQr9O9T_9VVXbKPZRUv4ykiBOkNjsHq9MMXczud5NgHOBN2pDrLb2GnkwsiGkby9zCeVSm4sN_wSFmuKI6sNTmjR8TCe4C_qjsd_RCIgjAksa3s-Df8bYxVAhDijFAVgPbnfyneX-a9ikfJPjFpjr_20tb9gD4';

export const ROADMAP_THUMB_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCtoqMn8hhSLGvbICAnZfXVckbkxJlP3dvhJ4hDatONMpo1TYDF6Oc40AcOR_zE3IHtIi1dBSs85yDhODGPrNcbne2d8Bc0GU0mwNXJFdpCwtDZA4UlA53VpQSv7g6eJ8lt0K_5rGWauAvmDWqNK6RqGVlAdPF2g85zc3eDgkoGehKSyIC_n2S3DqkQqys5cBgQZKFoQjdDc8ZY1PKUzqefWUIIpxlqfMG-F5Mr6-Y';

export const TOP_PLAYLISTS: PlaylistItem[] = [
  {
    id: 'pl-1',
    rank: 1,
    title: 'Full-Stack Next.js 15 & TypeScript Architecture',
    instructor: 'ByteGrad Studio',
    domain: 'Web Dev',
    difficulty: 'Intermediate',
    language: 'English',
    videosCount: 42,
    durationLabel: '18h 20m',
    hours: 18,
    qualityScore: 96,
    badge: { label: "Editor's Choice", variant: 'tertiary' },
    whyRecommended: 'Unmatched clarity on Server Actions, caching, and production-grade auth patterns.',
    thumbnail:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBHQdbslIQIjAf8sqrn-BNVoDd0oHJd54V1VBfymt2CGf_lkn-0vyAvJN0DyizkadEFx7ws3Y--L0p1UiTCRGRbHTJyI_MtRwygS4VkbK_W-P3A_rh847CTdlsYy7X_wkgeG8B9jahHFEfpnFgCCKczD_vv2_u9W8Qs42_0gOpC5GJMHFj6t-U4GkGjvgeJBlz4-gcSDH98tpNfifoH-2WnYKW5xaiYoEKOk1m77zs',
  },
  {
    id: 'pl-2',
    rank: 2,
    title: 'Neural Networks: Zero to Hero',
    instructor: 'Andrej Karpathy',
    domain: 'AI/ML',
    difficulty: 'Intermediate',
    language: 'English',
    videosCount: 10,
    durationLabel: '14h 10m',
    hours: 14,
    qualityScore: 94,
    badge: { label: 'Deep Dive', variant: 'primary' },
    whyRecommended: 'Builds backpropagation and GPT transformers from scratch with zero black-box magic.',
    thumbnail:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBJe_KX3ADpoPLIdKWZBGmUy9gSz4QFYBDSLmXNa_bdVhLnOaCe9pqNooJA8pWBQPELuZV5Fqo61cfpP_zyyRs-CZuhc-rCFoiqsgCAybv-fFDoWnZg7I9cvdFIX8DZuABXHlVgdYC9vXnA5ksXBTm2e_Rq0shMENwsV4MYrRJrKJ06-RUTEgLGfY7WDEeSM-fqruF5M4ZSrva_ZWeJPGB28wKkPgiEgT3sqHPMc8g',
  },
  {
    id: 'pl-3',
    rank: 3,
    title: 'Distributed Systems & Go Microservices',
    instructor: 'TechSchool',
    domain: 'Backend',
    difficulty: 'Advanced',
    language: 'English',
    videosCount: 36,
    durationLabel: '28h 05m',
    hours: 28,
    qualityScore: 92,
    badge: { label: 'Project-Based', variant: 'success' },
    whyRecommended: 'Covers gRPC, PostgreSQL transactions, Docker, and Kubernetes deployment end-to-end.',
    thumbnail:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDJ2cpXIDtN238Q60ZPWaOtlQ-dH8CDO43UEGDebkDYitv9M4N__JaihkRL2Rodbt1I-LlxqF0PYAS6otXomE9rUhO8uzs_xuMJpVGp97fGxEOgiDzehViT4lhIjl635WhTPj4OrKyMNguZy-zSJPeYtwPS9zCmWwD1HD3Fua4UM_h8lcIhdtHT3jTLYmATTntMGMzs_6a_74u7y4YLUQbRyd6Am6gbwn4I6Q4BmaY',
  },
  {
    id: 'pl-4',
    rank: 4,
    title: 'Complete DSA & Dynamic Programming Mastery',
    instructor: 'takeUforward',
    domain: 'DSA',
    difficulty: 'Beginner',
    language: 'English',
    videosCount: 64,
    durationLabel: '34h 15m',
    hours: 34,
    qualityScore: 91,
    badge: { label: 'Best for Beginners', variant: 'secondary' },
    whyRecommended: 'Structured intuition-first progression from recursion trees to space-optimized DP.',
    thumbnail:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDmYm9nYH3zSggLe4awMzQyOZ8OVvqVuMIlGrLn7QKVIErGM-gK72Hf2g76CsNlSV58lPAuRB3Cxgbc4gXgGJuxW7BeToZwCAlxWHw3BqFeo1QMWD2tZPZXroBQnbzYt-N4r1zgzrC60dfsocDqi6W7bCw7fBGnfxfD9ORdWXSwTZ4pq27ytWn8QWpKoV4_bfLTQQiYIVSYVNCntjghGuzySVy55Vv2GCm0rOMjW68',
  },
  {
    id: 'pl-5',
    rank: 5,
    title: 'Kubernetes & Terraform Production CI/CD',
    instructor: 'TechWorld with Nana',
    domain: 'DevOps',
    difficulty: 'Intermediate',
    language: 'English',
    videosCount: 22,
    durationLabel: '9h 40m',
    hours: 9,
    qualityScore: 89,
    badge: { label: 'Project-Based', variant: 'success' },
    whyRecommended: 'Visualizes cluster networking and automated GitOps pipelines without fluff.',
    thumbnail:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBl1zvqMurNXPnInW7G-EvFKjMpjdtbJSsCrFqQFpA4ZEACbtxrK60JDonXg9BQWBJ6a9EssbUVrICaqeEuLTTdO0gZA6iZ3DIDJCpyfIuhx5r1x1FBlkGYmEl45LOVW9zwoy_uCaW5s5wVYyG30rrsCawEqvo5AS3kaVIn0vbDPabXgZM7QNlouAPKt88fBrZaAZGn8M1Uj1rT3eiCnc669NyuxnI8ld7BWb1BUS4',
  },
  {
    id: 'pl-6',
    rank: 6,
    title: 'Modern React & State Machines in Hindi',
    instructor: 'Chai aur Code',
    domain: 'Web Dev',
    difficulty: 'Beginner',
    language: 'Hindi',
    videosCount: 30,
    durationLabel: '16h 15m',
    hours: 16,
    qualityScore: 88,
    badge: { label: 'Best for Beginners', variant: 'secondary' },
    whyRecommended: 'Crystal-clear mental models for hooks, context, and real-world state management.',
    thumbnail:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCDZFWCs9bz-A4TYpkPlGuRbWaQWO2bwRf3pWC958MKNlYqSdAx3lwCJsrNjaPeQShiVd_dwgOu1b9-d8d735_XAD7y2KBuLmhtQO7AQ4yPuD4FzmUpdQ3OmQL6eFDPw0vfIXudPY_mcaRjTiRAyB2aGvXCidTE-NErJbd3_KSGoVMKbZBWGpe1cS7IWSfB13wnWup846tPOtBYrh501RyLElNs4f_cxd7GuVqbNRI',
  },
];

export const COURSE_TOP_10_PLAYLISTS: PlaylistItem[] = [
  {
    id: 'c10-1',
    rank: 1,
    title: 'Complete React & Next.js Masterclass 2025',
    instructor: 'Academind',
    domain: 'Web Dev',
    difficulty: 'Intermediate',
    language: 'English',
    videosCount: 42,
    durationLabel: '24.5 hrs',
    hours: 24.5,
    qualityScore: 96,
    badge: { label: "Editor's Choice", icon: 'grade', variant: 'tertiary' },
    whyRecommended:
      'Unbeatable step-by-step clarity starting from vanilla JavaScript transition to Next.js App Router and full-stack API routes.',
    thumbnail:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC7auK4QScLGCs7A3tQfafJMh2AGUNaDt4nJE-Nq6BnBR5oIn6HgVy5ktixGWGvLbZZ2u-BXCbG9SS0R2muAsrw-Dol7TzMJUFajSWEFXUZB8e5ziwsVoLoEDFeBXbE7nGSaAyEa7UtwrbKNMLUZgbumqbSdwM6TcvU5F6SmG03fmyy4JnYuyuiLnxtO1HhCiWGL97AmrYT4rqJBOx-0zr8MCRfR86MtWpnOUfqqNQ',
  },
  {
    id: 'c10-2',
    rank: 2,
    title: 'Modern Full-Stack MERN Architecture with TypeScript',
    instructor: 'Traversy Media',
    domain: 'Web Dev',
    difficulty: 'Intermediate',
    language: 'English',
    videosCount: 36,
    durationLabel: '19.2 hrs',
    hours: 19.2,
    qualityScore: 94,
    badge: { label: 'Best Project-Based', icon: 'code', variant: 'secondary' },
    whyRecommended:
      'Builds a production-ready e-commerce platform with automated JWT auth and clean micro-services structure.',
    thumbnail:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCX2AIiNYZ10_EOKMNLplOODG9NVBsVTAxyoMF4DZR2UdJBjIzVRXV5XnLagITY7e_oyzdTk2HVh-Nxhol9k3JBzUIoeN2jP8IRW2KpHdCTNHFYynG7r1CKKVU1c2Om1HZhY-p10rG1HvdGToFSEN8qOVRWRHrNsMruT0Iee6Y60bJ4eiFN_L5dt8TZw079-4xmSxR4G2c5myKlXZ1a_pZO0QS2uXpBaYpfwHVKPwE',
  },
  {
    id: 'c10-3',
    rank: 3,
    title: 'Web Dev Bootcamp for Absolute Beginners',
    instructor: 'FreeCodeCamp / SuperSimpleDev',
    domain: 'Web Dev',
    difficulty: 'Beginner',
    language: 'English',
    videosCount: 50,
    durationLabel: '32.0 hrs',
    hours: 32.0,
    qualityScore: 93,
    badge: { label: 'Best for Beginners', icon: 'bolt', variant: 'primary' },
    whyRecommended:
      'Ideal zero-prerequisite starting point with interactive coding exercises and HTML/CSS/JS fundamentals.',
    thumbnail:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA5rb3Pv_1VZTQ0f-eYoQ92_SpfrzhexTd2xUkAt_EOpjzebViZA8JnS4Wb93vBC3hauW8JHt1VvZiQWowICj6h0spyiJPUzh2KoGK85Ioh1WQnbn38WrPRLEWAdI1J96JdT-skaOcgOUOdohs1HNHM2UMbS4rXvkmtkFKGyJiL6FqbAzifgSRzUhDiTuUgZHPGeJtAq_k_2_VCUJlqu0U9mssoqAK8R5rAMGZard0',
  },
  {
    id: 'c10-4',
    rank: 4,
    title: 'The Ultimate PostgreSQL & Prisma Backend Guide',
    instructor: 'Hussein Nasser',
    domain: 'Backend',
    difficulty: 'Intermediate',
    language: 'English',
    videosCount: 28,
    durationLabel: '16.0 hrs',
    hours: 16.0,
    qualityScore: 90,
    badge: { label: 'Database Core', variant: 'primary' },
    whyRecommended:
      'Deep dive into database indexing, ACID transactions, and query optimization for backend engineers.',
    thumbnail:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDu7Huo1dVof0qfH1eSCX4TfpOojfqxIU0yb58aUth8ls3s8OkgLyjYHq0nIheFAxoOi7gYl-QStYL6lSi9i-IXc0J8HBPY5cYrw9TY5lp6oG0V2VHfdhKlRFdHb3-RNsQKgwEd7u3XkNtBtPsxbG4CnaIujLEawIxKpNCZQtQc830YYV3lB4SbqeYAlZCiDKxr3pNDJxdeA2KTTAYIFW5oSJ7la0mGswPvBbA1nG4',
  },
  {
    id: 'c10-5',
    rank: 5,
    title: 'Tailwind CSS v4 & Modern Component Systems',
    instructor: 'Kevin Powell',
    domain: 'Web Dev',
    difficulty: 'Intermediate',
    language: 'English',
    videosCount: 20,
    durationLabel: '11.5 hrs',
    hours: 11.5,
    qualityScore: 88,
    badge: { label: 'UI Systems', variant: 'secondary' },
    whyRecommended:
      'Deep architectural focus on responsive grids, fluid typography, and accessible UI widgets.',
    thumbnail:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCqIdcCYUnKEY7eISbsNy928ubN6I6H1R55-NsqLvs2WFuTeKDSvHS2WASAXgRUq4Y4rBf5CLEo5IM4cSLrlJPEy5JmpJQD6LtQ2mNP02fSMFDCzNO3JiOYZcbaYe-t_zeeWuyjT4Aatxlnb6MQqp9QfBxxcqhfQUBJY-pzscQjEXlWxZI1UzbZEXVbuAHAACR0pOGIp7zl92bhseY6dopIBs9HtM-wQLBGyw_jAcQ',
  },
  {
    id: 'c10-6',
    rank: 6,
    title: 'Docker & DevOps CI/CD for Web Developers',
    instructor: 'TechWorld with Nana',
    domain: 'DevOps',
    difficulty: 'Intermediate',
    language: 'English',
    videosCount: 18,
    durationLabel: '9.0 hrs',
    hours: 9.0,
    qualityScore: 87,
    badge: { label: 'DevOps & Infra', variant: 'primary' },
    whyRecommended:
      'Pragmatic containerization and deployment pipelines without overwhelming enterprise complexity.',
    thumbnail:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCdJFgr_b558W5HbnFSibZWfVSxto8EVxaeIvMNJUv1SUgB7VbAOL6ozd00Y7EwXwy3dCc-JAE5Izsl2_9Z3_WwUXecxfaHXjDnb-MDLfsiBMPSnytkKrlRu7tWSWyFJO_YDbSTC_sf5Lvep66I5KTzwaTcxDAd6-pbpOMvY5kblXgf8_zP3m9T_2ZsZ--9XosxXzTQ55dTaXoKGueoLDPbIJt_OYvHeJRTkSz44Sg',
  },
  {
    id: 'c10-7',
    rank: 7,
    title: 'Git Internals, Rebasing & Team Workflows',
    instructor: 'ThePrimeagen',
    domain: 'DevOps',
    difficulty: 'Beginner',
    language: 'English',
    videosCount: 14,
    durationLabel: '7.5 hrs',
    hours: 7.5,
    qualityScore: 86,
    badge: { label: 'Tooling', variant: 'primary' },
    whyRecommended: 'Demystifies Git DAG internals, interactive rebasing, and bisect debugging.',
    thumbnail:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBl1zvqMurNXPnInW7G-EvFKjMpjdtbJSsCrFqQFpA4ZEACbtxrK60JDonXg9BQWBJ6a9EssbUVrICaqeEuLTTdO0gZA6iZ3DIDJCpyfIuhx5r1x1FBlkGYmEl45LOVW9zwoy_uCaW5s5wVYyG30rrsCawEqvo5AS3kaVIn0vbDPabXgZM7QNlouAPKt88fBrZaAZGn8M1Uj1rT3eiCnc669NyuxnI8ld7BWb1BUS4',
  },
  {
    id: 'c10-8',
    rank: 8,
    title: 'Redis In-Memory Caching & Rate Limiting',
    instructor: 'ByteByteGo Labs',
    domain: 'Backend',
    difficulty: 'Advanced',
    language: 'English',
    videosCount: 16,
    durationLabel: '8.2 hrs',
    hours: 8.2,
    qualityScore: 86,
    badge: { label: 'Performance', variant: 'secondary' },
    whyRecommended: 'Practical distributed caching, pub/sub streams, and sliding-window rate limiters.',
    thumbnail:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCF-sGwqmdAmofbx0vA6AF0mwgfDMd3_N576kvsd9-cMKBr9_8jxV6WewggTR5yY9thKJPlLbDJ9d21dKZu-FPDyQtFjs3yBHvepj0iLIxizHmhbg1qMNQ5lrop7IXQNlFEBgPC-L0aP66BUzOS9n4KyrLFquva5uY0lYWOaUMXiRrLsQ1sB6G6-RB49hWbq_Elf_2dKjZJJkwZNZ422XXaOhteJM7SYbFVL_lI9zk',
  },
  {
    id: 'c10-9',
    rank: 9,
    title: 'AWS Cloud Foundations & Serverless APIs',
    instructor: 'freeCodeCamp',
    domain: 'DevOps',
    difficulty: 'Intermediate',
    language: 'English',
    videosCount: 24,
    durationLabel: '14.0 hrs',
    hours: 14.0,
    qualityScore: 85,
    badge: { label: 'Cloud Ready', variant: 'tertiary' },
    whyRecommended: 'Hands-on Lambda, API Gateway, DynamoDB, and IAM least-privilege policies.',
    thumbnail:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDJ2cpXIDtN238Q60ZPWaOtlQ-dH8CDO43UEGDebkDYitv9M4N__JaihkRL2Rodbt1I-LlxqF0PYAS6otXomE9rUhO8uzs_xuMJpVGp97fGxEOgiDzehViT4lhIjl635WhTPj4OrKyMNguZy-zSJPeYtwPS9zCmWwD1HD3Fua4UM_h8lcIhdtHT3jTLYmATTntMGMzs_6a_74u7y4YLUQbRyd6Am6gbwn4I6Q4BmaY',
  },
  {
    id: 'c10-10',
    rank: 10,
    title: 'Web Security, OAuth2 & OWASP Top 10',
    instructor: 'Hussein Nasser',
    domain: 'Backend',
    difficulty: 'Advanced',
    language: 'English',
    videosCount: 15,
    durationLabel: '9.5 hrs',
    hours: 9.5,
    qualityScore: 85,
    badge: { label: 'Security', variant: 'warning' },
    whyRecommended: 'Covers PKCE flows, CSRF defenses, CSP headers, and secure session rotation.',
    thumbnail:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCSNmMeW-2k4k6XRqrD98zlRBIHQwtmeyFeaoM_aqRdT554cjC7gjb1hhvakvWLa26xq7BZXnAGRFerP3n6gsKXmU8RJ6HD-r_LIdA5dpgUEe0nysxVcqa7DxCmy4a2fFBu4caYjjGmtqZAhml0P4Tt4Wc-mAT4ifQnjCxbcr5DPPN1pJiUyXW27XITLTB2rOexTmZwUdJEK_5Fyk2gqanizleDRydgNLNOVRC7LMU',
  },
];

export const PLAYER_LESSONS: LessonItem[] = [
  {
    id: 24,
    title: 'React Component Lifecycle Explained',
    duration: '18:20',
    durationSeconds: 1100,
    status: 'completed',
    module: 'Module 4: Hooks System',
  },
  {
    id: 25,
    title: 'Introduction to useState Hook',
    duration: '22:15',
    durationSeconds: 1335,
    status: 'completed',
    module: 'Module 4: Hooks System',
  },
  {
    id: 26,
    title: 'React Hooks in Depth: useEffect Lifecycle, Dependencies & Cleanup',
    duration: '28:40',
    durationSeconds: 1720,
    status: 'playing',
    progressPct: 44,
    watchedLabel: '12:35 / 28:40',
    module: 'Module 4: Hooks System',
  },
  {
    id: 27,
    title: 'useMemo & useCallback Performance Optimization',
    duration: '31:10',
    durationSeconds: 1870,
    status: 'up-next',
    module: 'Module 4: Hooks System',
  },
  {
    id: 28,
    title: 'Building Custom Hooks from Scratch',
    duration: '24:50',
    durationSeconds: 1490,
    status: 'upcoming',
    module: 'Module 4: Hooks System',
  },
  {
    id: 29,
    title: 'Context API vs Zustand State Management',
    duration: '35:00',
    durationSeconds: 2100,
    status: 'upcoming',
    module: 'Module 4: Hooks System',
  },
  {
    id: 30,
    title: 'Project: Building a Kanban Task App',
    duration: '48:15',
    durationSeconds: 2895,
    status: 'milestone',
    module: 'Module 4: Hooks System',
  },
  {
    id: 31,
    title: 'Server Components vs Client Directives',
    duration: '26:40',
    durationSeconds: 1600,
    status: 'upcoming',
    module: 'Module 4: Hooks System',
  },
];

export const INITIAL_NOTES: NoteItem[] = [
  {
    id: '1',
    course: 'Full Stack Web Development',
    modulePath: 'Full Stack Web Dev / React Hooks / Ep. 4',
    title: 'React Hooks in Depth: useEffect Cleanup',
    type: 'Video Notes',
    timestampOrModule: '12:35',
    summary:
      'Returning a cleanup function prevents memory leaks on unmounted components and cancels stale subscriptions...',
    bodyParagraphs: [
      'When subscribing to external data sources, WebSockets, or browser event listeners inside useEffect, always return a cleanup function. React executes this cleanup before re-running the effect and when the component unmounts.',
    ],
    bullets: [
      'Prevents memory leaks from orphaned listeners or timers.',
      'Avoids race conditions by aborting in-flight fetch requests when dependencies change.',
    ],
    codeLang: 'JavaScript • useEffect Cleanup',
    codeSnippet: `useEffect(() => {
  const controller = new AbortController();

  async function fetchUser() {
    const res = await fetch(\`/api/users/\${userId}\`, {
      signal: controller.signal,
    });
    const data = await res.json();
    setUser(data);
  }

  fetchUser();
  return () => controller.abort();
}, [userId]);`,
    editedAgo: 'Edited 2m ago',
    lessonNumber: 26,
  },
  {
    id: '2',
    course: 'Full Stack Web Development',
    modulePath: 'Full Stack Web Dev / Next.js App Router / Ep. 2',
    title: 'Server Actions & Optimistic UI Updates',
    type: 'Video Notes',
    timestampOrModule: '04:18',
    summary:
      'Use useOptimistic hook to immediately reflect mutations in the UI while the server action resolves...',
    bodyParagraphs: [
      'React 19 useOptimistic allows mutations to feel instantaneous while automatically rolling back if the async Server Action rejects.',
    ],
    bullets: [
      'Pair useOptimistic with startTransition or native form actions.',
      'Always revalidatePath or revalidateTag on successful server mutation.',
    ],
    codeLang: 'TypeScript • Optimistic Mutation',
    codeSnippet: `const [optimisticLikes, addOptimisticLike] = useOptimistic(
  likes,
  (state, delta: number) => state + delta
);`,
    editedAgo: 'Edited yesterday',
  },
  {
    id: '3',
    course: 'Full Stack Web Development',
    modulePath: 'Full Stack Web Dev / PostgreSQL & Prisma',
    title: 'Indexing Strategies for Composite Queries',
    type: 'Course Notes',
    timestampOrModule: 'Module 6',
    summary:
      'Column order in a B-Tree composite index matters: place high-selectivity equality columns first...',
    bodyParagraphs: [
      'A composite index (tenant_id, status, created_at) accelerates queries filtering on tenant_id alone or tenant_id + status, following the leftmost prefix rule.',
    ],
    bullets: [
      'Place equality predicates before range predicates (>, <, BETWEEN).',
      'Verify index usage with EXPLAIN (ANALYZE, BUFFERS).',
    ],
    codeLang: 'SQL • Composite Index',
    codeSnippet: `CREATE INDEX CONCURRENTLY idx_enrollments_user_status
ON enrollments (user_id, status, updated_at DESC);`,
    editedAgo: 'Edited 3d ago',
  },
  {
    id: '4',
    course: 'Full Stack Web Development',
    modulePath: 'Full Stack Web Dev / Auth & Security / Ep. 7',
    title: 'JWT Refresh Token Rotation Flow',
    type: 'Video Notes',
    timestampOrModule: '19:42',
    summary:
      'Store refresh tokens in HttpOnly, Secure, SameSite=Strict cookies and invalidate token families on reuse...',
    bodyParagraphs: [
      'Short-lived access tokens (15m) paired with rotating opaque refresh tokens limit blast radius and enable immediate revocation on token reuse detection.',
    ],
    bullets: [
      'Never store refresh tokens in localStorage.',
      'Revoke the entire token family if a previously rotated token is replayed.',
    ],
    editedAgo: 'Edited 5d ago',
  },
  {
    id: '5',
    course: 'System Design & Architecture',
    modulePath: 'System Design / Distributed Caching',
    title: 'Consistent Hashing & Virtual Nodes',
    type: 'Course Notes',
    timestampOrModule: 'Module 3',
    summary:
      'Minimizes key remapping when cache nodes scale up or down by mapping servers onto a hash ring...',
    bodyParagraphs: [
      'Virtual nodes (vnodes) distribute each physical shard across 100–200 positions on the 32-bit hash ring, preventing hot spots when cluster topology shifts.',
    ],
    bullets: [
      'Adding 1 node only moves ~1/N keys instead of (N-1)/N keys.',
      'Smooths load variance across heterogeneous hardware.',
    ],
    editedAgo: 'Edited 1w ago',
  },
];

export const INITIAL_BOOKMARK_PLAYLISTS: (PlaylistItem & { category: string; channel: string })[] = [
  {
    id: 'bm-pl-1',
    title: 'Distributed Systems & Raft Consensus',
    instructor: 'MIT OpenCourseWare',
    channel: 'MIT OpenCourseWare',
    category: 'Systems',
    domain: 'Systems',
    difficulty: 'Advanced',
    language: 'English',
    videosCount: 22,
    durationLabel: '22 videos',
    hours: 20,
    qualityScore: 97,
    progress: 64,
    whyRecommended: 'Gold-standard systems engineering lectures on consensus and fault tolerance.',
    thumbnail:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDOhHBulCtqBVmtbSbfCakimZStOwNPCFIS49l90iyimgj6cpZY0W_twTFchGpV3O_NQF6dzWrP0mHJJ7oM1RHWLjvPaA8chvdOuaeR6GZ1nsh58WflK-ltAUjoU0U_byBkpSZb-6rh8vqBKht0BAezeWNkPkFYsXpsQUMg0chuZFX1qWCqNGKYx_KQyKEwR8jX8Dcjhej9ZO1gfhAxELJ6SExXUdntD2MhGqr08FQ',
  },
  {
    id: 'bm-pl-2',
    title: 'Advanced TypeScript Patterns & Type-Level Programming',
    instructor: 'Matt Pocock',
    channel: 'Matt Pocock',
    category: 'Frontend',
    domain: 'Frontend',
    difficulty: 'Intermediate',
    language: 'English',
    videosCount: 14,
    durationLabel: '14 videos',
    hours: 8,
    qualityScore: 95,
    progress: 38,
    whyRecommended: 'Master generics, conditional types, and inference.',
    thumbnail:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBAf2oJ8XY_gzwAhTjLtNfmpMlbkUHv3pQhMk9trNqtotddrJtTf1XkB9mmzN-kP6LBW-X13Xi148By5JMHFzWWDb2TV3xsXRh3XrJFw3bHTNfwQbJ8Wz4pFl0vF-HppoFnrNFRLvxx_-DEbSGNyEG9XYNLPaL-urBDV36Tyx9QBuOLc788NQbvcFQwxTUaX_Qd5Lgffe9LhzA-cIfmJICwYaasMQQyq_jSGpIFMzE',
  },
  {
    id: 'bm-pl-3',
    title: 'Kubernetes Internals & Production Clusters',
    instructor: 'TechWorld with Nana',
    channel: 'TechWorld with Nana',
    category: 'DevOps',
    domain: 'DevOps',
    difficulty: 'Intermediate',
    language: 'English',
    videosCount: 19,
    durationLabel: '19 videos',
    hours: 12,
    qualityScore: 91,
    progress: 0,
    whyRecommended: 'End-to-end Kubernetes cluster lifecycle and networking.',
    thumbnail:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDhkWziWHjSMMcuvwYKhuFQKt_tev0pYPXQzZw0OKUqTVeo_Wn1uO_XCTPOxy68RNxaCavtljd1NScv8LzZAAGjNwGiI63NbGEmKZ3PQKmltuW7F3ugPN5PwZhfs46JvpyDHmmjPES6Euo5UU9gXYeyNkbRnSzm-CGpf4B8P0DMNDJ0nnICyKN9KXN3DmVqed4che9xs3Rus120eOl1XwrCabWImlKOBWugmwB0eI0',
  },
  {
    id: 'bm-pl-4',
    title: 'Building High-Throughput APIs in Go',
    instructor: 'Anthony GG',
    channel: 'Anthony GG',
    category: 'Backend',
    domain: 'Backend',
    difficulty: 'Intermediate',
    language: 'English',
    videosCount: 16,
    durationLabel: '16 videos',
    hours: 11,
    qualityScore: 93,
    progress: 82,
    whyRecommended: 'Concurrent Go services and clean microservice architecture.',
    thumbnail:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCF-sGwqmdAmofbx0vA6AF0mwgfDMd3_N576kvsd9-cMKBr9_8jxV6WewggTR5yY9thKJPlLbDJ9d21dKZu-FPDyQtFjs3yBHvepj0iLIxizHmhbg1qMNQ5lrop7IXQNlFEBgPC-L0aP66BUzOS9n4KyrLFquva5uY0lYWOaUMXiRrLsQ1sB6G6-RB49hWbq_Elf_2dKjZJJkwZNZ422XXaOhteJM7SYbFVL_lI9zk',
  },
  {
    id: 'bm-pl-5',
    title: 'Neural Networks: Zero to Hero',
    instructor: 'Andrej Karpathy',
    channel: 'Andrej Karpathy',
    category: 'AI / ML',
    domain: 'AI/ML',
    difficulty: 'Intermediate',
    language: 'English',
    videosCount: 10,
    durationLabel: '10 videos',
    hours: 14,
    qualityScore: 96,
    progress: 15,
    whyRecommended: 'Implement autograd and transformers from scratch.',
    thumbnail:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDLr9ON9MRdMiB3SeBe1HQp0p6YllKo8c8yCjit6VhwY-f7EeA3VgzaQaHoa53ft1uqi-x3R87D2NEQd9D7ZDrL0I4GkQMklIbK-OFzSdAEe7xR5OCHreSwzvKaGPmFcQrr7mmacHQxPNqYltPXPvPrZSH12801ZuwAjGzCvSzGtCL5S4CueSfBBM2G-PzCCbVuCcWyC7luIPFmWmouVefUT5KG7frKtReGVUwj1iw',
  },
  {
    id: 'bm-pl-6',
    title: 'PostgreSQL Query Optimization & Indexing',
    instructor: 'Hussein Nasser',
    channel: 'Hussein Nasser',
    category: 'Backend',
    domain: 'Backend',
    difficulty: 'Intermediate',
    language: 'English',
    videosCount: 12,
    durationLabel: '12 videos',
    hours: 9,
    qualityScore: 92,
    progress: 0,
    whyRecommended: 'B-Tree internals and execution plan tuning.',
    thumbnail:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBhjZ2JuVFAZKRD2bzC78wLm0Gc4Kk5ZeQWWyjsMYAWqMol0TEAVZUqX6lddxfVkJdsFBMAYCBUfpfk9ySUjqk_iru7fDb_kB1S7PIl3ZR4owV-ZtVyzytOc-f4I2nkTBIRdl2z4NMqE2IRSioiTJH0Ab4ao5vplKj6lzXbutOYQlnjX-NVFDaR1L4ZkTaFKjTO2HO07ZmidgY4PiHSfOgNr5l0mfHl5JW1q4eAHGU',
  },
];

export const ROADMAP_STAGES: Record<string, RoadmapStage[]> = {
  'Full Stack Web': [
    {
      stageNumber: 'Stage 01',
      title: 'Frontend Foundations',
      description:
        'Core semantic markup, CSS cascade architectures, responsive layout dynamics, and modern asynchronous JavaScript.',
      status: 'completed',
      metaLeft: 'Mastered in 24 hrs',
      metaRight: 'Completed • 100%',
      topics: [
        { label: 'HTML5 Semantics', done: true },
        { label: 'Modern CSS3 & Flexbox', done: true },
        { label: 'ES6+ & Async/Await', done: true },
      ],
      linkedPlaylist: { title: 'JavaScript Mastery', progressLabel: '40/40 Videos Watched' },
    },
    {
      stageNumber: 'Stage 02 • Active',
      title: 'Modern Frontend & Component Architecture',
      description:
        'Component lifecycle, unidirectional data flow, custom hooks composition, atomic CSS styling, and global state machines.',
      status: 'active',
      metaLeft: 'Current Focus',
      metaRight: '45% Completed',
      topics: [
        { label: 'Tailwind CSS & Design Systems', unlocked: true, note: 'Unlocked • 12 Modules' },
        { label: 'State Management (Zustand)', unlocked: false, note: 'Upcoming in Stage 2' },
      ],
    },
    {
      stageNumber: 'Stage 03',
      title: 'Backend Systems & API Architecture',
      description:
        'Event-driven runtime environments, asynchronous middleware pipelines, RESTful data contracts, and request lifecycle management.',
      status: 'locked',
      metaLeft: 'Estimated 30 Hours',
      metaRight: 'Prerequisites Pending',
      topics: [
        { label: 'Node.js Runtime' },
        { label: 'Express.js Framework' },
        { label: 'RESTful API Design & Validation' },
      ],
      linkedPlaylist: { title: 'Node.js & Express Architecture by Traversy Media', progressLabel: 'Curriculum Preview' },
    },
    {
      stageNumber: 'Stage 04',
      title: 'Database Engineering & Caching',
      description: 'PostgreSQL Relational DB • Prisma ORM • Redis In-Memory Caching & Session Stores',
      status: 'locked',
      metaLeft: 'Estimated 18 Hours',
      metaRight: 'Locked Module',
    },
    {
      stageNumber: 'Stage 05',
      title: 'Advanced Architecture & Cloud Deployment',
      description: 'JWT & OAuth2 Authentication • Docker Containerization • Next.js Full Stack SSR',
      status: 'locked',
      metaLeft: 'Estimated 22 Hours',
      metaRight: 'Locked Module',
    },
    {
      stageNumber: 'Stage 06 • Graduation',
      title: 'Production Capstone Projects',
      description: '1. Developer Portfolio • 2. Collaborative SaaS • 3. AWS Production Deploy',
      status: 'locked',
      metaLeft: 'Capstone',
      metaRight: 'Capstone Threshold',
    },
  ],
  'AI & Machine Learning': [
    {
      stageNumber: 'Stage 01',
      title: 'Python & Linear Algebra Foundations',
      description: 'Vectorized NumPy operations, matrix calculus, probability distributions, and PyTorch tensors.',
      status: 'completed',
      metaLeft: 'Mastered in 18 hrs',
      metaRight: 'Completed • 100%',
      topics: [
        { label: 'NumPy & Vectorization', done: true },
        { label: 'Multivariable Calculus', done: true },
        { label: 'PyTorch Autograd', done: true },
      ],
    },
    {
      stageNumber: 'Stage 02 • Active',
      title: 'Deep Learning & Transformer Architecture',
      description: 'Backpropagation from scratch, attention mechanisms, tokenization, and fine-tuning LLMs.',
      status: 'active',
      metaLeft: 'Current Focus',
      metaRight: '52% Completed',
      topics: [
        { label: 'Makemore & MLP Language Models', unlocked: true, note: 'Unlocked • 6 Modules' },
        { label: 'GPT Self-Attention Blocks', unlocked: false, note: 'Upcoming in Stage 2' },
      ],
    },
    {
      stageNumber: 'Stage 03',
      title: 'RAG Pipelines & Production Inference',
      description: 'Vector databases, hybrid retrieval, eval harnesses, and vLLM serving.',
      status: 'locked',
      metaLeft: 'Estimated 24 Hours',
      metaRight: 'Prerequisites Pending',
    },
  ],
  'DevOps & Cloud Native': [
    {
      stageNumber: 'Stage 01',
      title: 'Linux, Networking & Shell Automation',
      description: 'Process isolation, cgroups, namespaces, DNS, TLS handshakes, and Bash scripting.',
      status: 'completed',
      metaLeft: 'Mastered in 16 hrs',
      metaRight: 'Completed • 100%',
      topics: [
        { label: 'Linux Kernel Primitives', done: true },
        { label: 'TCP/IP & TLS', done: true },
        { label: 'Systemd & Logging', done: true },
      ],
    },
    {
      stageNumber: 'Stage 02 • Active',
      title: 'Containers, Docker & Kubernetes',
      description: 'Multi-stage builds, container registries, K8s pods, ingress controllers, and Helm.',
      status: 'active',
      metaLeft: 'Current Focus',
      metaRight: '40% Completed',
    },
    {
      stageNumber: 'Stage 03',
      title: 'Terraform IaC & GitOps CI/CD',
      description: 'Declarative cloud provisioning, GitHub Actions, ArgoCD, and Prometheus observability.',
      status: 'locked',
      metaLeft: 'Estimated 20 Hours',
      metaRight: 'Prerequisites Pending',
    },
  ],
};

export const INITIAL_ROADMAP_MILESTONES: RoadmapMilestone[] = [
  { id: 'm1', title: 'JSX Syntax & Virtual DOM Principles', statusText: 'Completed', completed: true },
  { id: 'm2', title: 'useState & useEffect Side Effects', statusText: 'Completed', completed: true },
  { id: 'm3', title: 'Props Drilling vs Context Providers', statusText: 'Completed', completed: true },
  { id: 'm4', title: 'Custom Hooks Abstraction', statusText: 'Active Objective', completed: false },
  { id: 'm5', title: 'useMemo & useCallback Render Performance', statusText: 'Upcoming', completed: false },
  { id: 'm6', title: 'Tailwind UI Architecture Implementation', statusText: 'Upcoming', completed: false },
  { id: 'm7', title: 'Deploy React SPA to Vercel/Cloudflare', statusText: 'Stage Graduation Gate', completed: false },
];

export const LEARNING_HISTORY_ITEMS: HistoryActivity[] = [
  {
    id: 'h1',
    group: 'today',
    type: 'video',
    title: '08. Distributed Consensus & Raft Leader Election',
    badge: '24m / 38m watched',
    course: 'Systems Design & Distributed Architecture',
    timeAgo: '2h ago',
    searchKeywords: 'distributed consensus raft algorithm leader election systems design',
    actionLabel: 'Resume',
  },
  {
    id: 'h2',
    group: 'today',
    type: 'note',
    title: 'Note: Raft Log Replication & Split-Brain Prevention',
    badge: '3 code snippets',
    course: 'Systems Design & Distributed Architecture',
    timeAgo: '3h ago',
    searchKeywords: 'raft log replication state machine safety systems design',
    actionLabel: 'View Note',
  },
  {
    id: 'h3',
    group: 'today',
    type: 'completed',
    title: '04. Zero-Copy Networking with epoll & io_uring',
    badge: 'Completed • 42m',
    course: 'High-Performance Rust & Async Runtimes',
    timeAgo: '5h ago',
    searchKeywords: 'zero-copy networking epoll io_uring rust async runtime',
    actionLabel: 'Resume',
  },
  {
    id: 'h4',
    group: 'today',
    type: 'milestone',
    title: 'Milestone Unlocked: Concurrency & Memory Safety',
    badge: 'Phase 2 Complete',
    course: 'Full-Stack Systems Roadmap',
    timeAgo: '6h ago',
    searchKeywords: 'systems architect phase 2 milestone badge',
    actionLabel: 'View Note',
  },
  {
    id: 'h5',
    group: 'yesterday',
    type: 'video',
    title: '12. PostgreSQL Query Planner & B-Tree Internals',
    badge: '18m / 31m watched',
    course: 'Database Engineering Mastery',
    timeAgo: 'Yesterday at 21:15',
    searchKeywords: 'postgres query planner b-tree index internals',
    actionLabel: 'Resume',
  },
  {
    id: 'h6',
    group: 'yesterday',
    type: 'note',
    title: 'Note: Reading EXPLAIN ANALYZE Cost Estimates',
    badge: '420 words',
    course: 'Database Engineering Mastery',
    timeAgo: 'Yesterday at 20:42',
    searchKeywords: 'explain analyze sequential scan index only scan',
    actionLabel: 'View Note',
  },
  {
    id: 'h7',
    group: 'yesterday',
    type: 'completed',
    title: '11. MVCC & Snapshot Isolation Deep Dive',
    badge: 'Completed • 29m',
    course: 'Database Engineering Mastery',
    timeAgo: 'Yesterday at 18:30',
    searchKeywords: 'mvcc isolation levels snapshot isolation',
    actionLabel: 'Resume',
  },
  {
    id: 'h8',
    group: 'earlier',
    type: 'completed',
    title: '06. TypeScript Compiler AST & Conditional Types',
    badge: 'Completed • 36m',
    course: 'Type-Level Programming in TypeScript',
    timeAgo: 'Oct 21 at 19:05',
    searchKeywords: 'typescript compiler ast type narrowing generics',
    actionLabel: 'Resume',
  },
  {
    id: 'h9',
    group: 'earlier',
    type: 'video',
    title: '02. Kubernetes Control Plane & etcd Watch Loops',
    badge: '14m / 45m watched',
    course: 'Cloud-Native Infrastructure & Orchestration',
    timeAgo: 'Oct 20 at 14:20',
    searchKeywords: 'kubernetes control plane etcd scheduler',
    actionLabel: 'Resume',
  },
];
