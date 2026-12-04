import React, { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MaterialIcon, SafeImage } from '../components/MediaElements';
import { useLMS } from '../context/LMSContext';
import { USER_AVATAR_URL } from '../data/lmsData';

interface SubjectTab {
  id: string;
  label: string;
  live?: boolean;
}

const SUBJECT_TABS: SubjectTab[] = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend & React' },
  { id: 'fullstack', label: 'Full-Stack JS', live: true },
  { id: 'backend', label: 'Backend & APIs' },
  { id: 'typescript', label: 'TypeScript' },
  { id: 'system', label: 'System Design' },
];

interface RecommendedCourseCard {
  id: string;
  subject: string;
  title: string;
  instructorName: string;
  instructorAvatar: string;
  hoursTaken: number;
  totalHours: number;
  live?: boolean;
}

const RECOMMENDED_COURSES: RecommendedCourseCard[] = [
  {
    id: 'rec-course-1',
    subject: 'fullstack',
    title: 'Complete React JS Mastery',
    instructorName: 'Academind',
    instructorAvatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCSNmMeW-2k4k6XRqrD98zlRBIHQwtmeyFeaoM_aqRdT554cjC7gjb1hhvakvWLa26xq7BZXnAGRFerP3n6gsKXmU8RJ6HD-r_LIdA5dpgUEe0nysxVcqa7DxCmy4a2fFBu4caYjjGmtqZAhml0P4Tt4Wc-mAT4ifQnjCxbcr5DPPN1pJiUyXW27XITLTB2rOexTmZwUdJEK_5Fyk2gqanizleDRydgNLNOVRC7LMU',
    hoursTaken: 8,
    totalHours: 32,
    live: true,
  },
  {
    id: 'rec-course-2',
    subject: 'frontend',
    title: 'Tailwind CSS Pro Layouts',
    instructorName: 'Kevin Powell',
    instructorAvatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuActMiWLSo97S-mwon4iNOPK2HnTaAR3-J0KnFLN2YJh9hQYoSlGsEkcs5G1eeg_7mYMMpVeZ-Jp5hlqXd2XYvixjeJNl5Z4faCHJYUV992Q92siW1cD8ZV7GfDhaHmucFio1tjRMhk_5TB_LNDixarmfhctPHLkoMNRlkRnDnLDHx_CQqBiFozW8qol94Hh4kYG_KV0qrHyI6qVl2k14hZK8LNMDK7R-oXk2lJHMs',
    hoursTaken: 8,
    totalHours: 32,
  },
  {
    id: 'rec-course-3',
    subject: 'typescript',
    title: 'TypeScript Deep Dive',
    instructorName: 'Matt Pocock',
    instructorAvatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCsrArtUXV8nlb63BVM3JfR6-X12EzrqPTg_hZ00yC0uSVQ0gbYMAlAduYyUrouWeaFK_GSSSHTDGxEo4lrjX_yb3ecOMD_P1Ic3V36ErExnKQy2sNP7I_WFVy2Bt7I0LIhgtnomQRChb1qM9JcgIToYlieND4t-6mQRuswRQaktuwvnaMYhMLxJe9cdEJldj797kYYXRB-RLsSd1snGnujmi9-8AuxVOhqoKlmqCc',
    hoursTaken: 6,
    totalHours: 24,
  },
  {
    id: 'rec-course-4',
    subject: 'backend',
    title: 'Node.js & Express API',
    instructorName: 'Traversy Media',
    instructorAvatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBHQdbslIQIjAf8sqrn-BNVoDd0oHJd54V1VBfymt2CGf_lkn-0vyAvJN0DyizkadEFx7ws3Y--L0p1UiTCRGRbHTJyI_MtRwygS4VkbK_W-P3A_rh847CTdlsYy7X_wkgeG8B9jahHFEfpnFgCCKczD_vv2_u9W8Qs42_0gOpC5GJMHFj6t-U4GkGjvgeJBlz4-gcSDH98tpNfifoH-2WnYKW5xaiYoEKOk1m77zs',
    hoursTaken: 3,
    totalHours: 22,
  },
  {
    id: 'rec-course-5',
    subject: 'system',
    title: 'Distributed System Design',
    instructorName: 'ByteByteGo',
    instructorAvatar: USER_AVATAR_URL,
    hoursTaken: 5,
    totalHours: 18,
  },
];

interface ClassItem {
  id: string;
  subject: string;
  title: string;
  duration: string;
  lessons: number;
  assignments: number;
  students: number;
  status: 'live' | 'upcoming';
  iconBg: string;
  iconColor: string;
  icon: string;
}

const YOUR_CLASSES: ClassItem[] = [
  {
    id: 'cls-1',
    subject: 'fullstack',
    title: 'React Hooks & State Architecture',
    duration: '50 Minute',
    lessons: 21,
    assignments: 5,
    students: 34,
    status: 'live',
    iconBg: 'bg-[#ECFDF5] dark:bg-[#262626]',
    iconColor: 'text-[#16A34A] dark:text-[#4ADE80]',
    icon: 'hub',
  },
  {
    id: 'cls-2',
    subject: 'backend',
    title: 'Node.js Microservices & Auth',
    duration: '40 Minute',
    lessons: 32,
    assignments: 7,
    students: 28,
    status: 'upcoming',
    iconBg: 'bg-[#EFF6FF] dark:bg-[#262626]',
    iconColor: 'text-[#0B63CE] dark:text-[#60A5FA]',
    icon: 'dns',
  },
  {
    id: 'cls-3',
    subject: 'typescript',
    title: 'TypeScript Generics Workshop',
    duration: '45 Minute',
    lessons: 18,
    assignments: 4,
    students: 22,
    status: 'live',
    iconBg: 'bg-[#FEF3C7] dark:bg-[#262626]',
    iconColor: 'text-[#D97706] dark:text-[#FBBF24]',
    icon: 'code',
  },
  {
    id: 'cls-4',
    subject: 'frontend',
    title: 'CSS Grid & Motion Systems',
    duration: '35 Minute',
    lessons: 15,
    assignments: 3,
    students: 19,
    status: 'upcoming',
    iconBg: 'bg-[#F3E8FF] dark:bg-[#262626]',
    iconColor: 'text-[#7C3AED] dark:text-[#C4B5FD]',
    icon: 'palette',
  },
];

interface ActivityPoint {
  month: string;
  studyHours: number;
  completionScore: number;
}

const ACTIVITY_PERIODS: Record<'h2' | 'h1', { label: string; points: ActivityPoint[] }> = {
  h2: {
    label: 'Aug – Jan',
    points: [
      { month: 'August', studyHours: 60, completionScore: 48 },
      { month: 'September', studyHours: 47, completionScore: 62 },
      { month: 'October', studyHours: 63, completionScore: 74 },
      { month: 'November', studyHours: 54, completionScore: 56 },
      { month: 'December', studyHours: 76, completionScore: 64 },
      { month: 'January', studyHours: 66, completionScore: 70 },
    ],
  },
  h1: {
    label: 'Feb – Jul',
    points: [
      { month: 'February', studyHours: 42, completionScore: 50 },
      { month: 'March', studyHours: 58, completionScore: 65 },
      { month: 'April', studyHours: 51, completionScore: 58 },
      { month: 'May', studyHours: 68, completionScore: 76 },
      { month: 'June', studyHours: 61, completionScore: 69 },
      { month: 'July', studyHours: 74, completionScore: 82 },
    ],
  },
};

function buildSmoothPath(coords: { x: number; y: number }[]): string {
  if (coords.length === 0) return '';
  if (coords.length === 1) return `M ${coords[0].x} ${coords[0].y}`;
  let d = `M ${coords[0].x} ${coords[0].y}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const p0 = coords[i];
    const p1 = coords[i + 1];
    const midX = (p0.x + p1.x) / 2;
    d += ` C ${midX} ${p0.y}, ${midX} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return d;
}

export const OverviewPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, completedLessons, showToast, updateUser } = useLMS();

  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [classFilter, setClassFilter] = useState<'all' | 'live' | 'upcoming'>('all');
  const [periodKey, setPeriodKey] = useState<'h2' | 'h1'>('h2');
  const [activeMonthIdx, setActiveMonthIdx] = useState<number>(3); // November (54 Hours)
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState('Tomorrow, 10:00 AM');
  const [bonusPoints, setBonusPoints] = useState(0);

  const carouselRef = useRef<HTMLDivElement>(null);

  const xpDollars = 240 + completedLessons.length * 25;
  const totalPoints = user.streakDays + bonusPoints;
  const completedCerts = 18 + completedLessons.length - 2;

  const filteredRecommended = useMemo(() => {
    if (selectedSubject === 'all') return RECOMMENDED_COURSES;
    const matches = RECOMMENDED_COURSES.filter((c) => c.subject === selectedSubject);
    return matches.length > 0 ? matches : RECOMMENDED_COURSES;
  }, [selectedSubject]);

  const filteredClasses = useMemo(() => {
    return YOUR_CLASSES.filter((cls) => {
      const subjectOk = selectedSubject === 'all' || cls.subject === selectedSubject;
      const statusOk = classFilter === 'all' || cls.status === classFilter;
      return subjectOk && statusOk;
    });
  }, [selectedSubject, classFilter]);

  const scrollCarousel = (dir: 'left' | 'right') => {
    if (!carouselRef.current) return;
    const offset = dir === 'left' ? -300 : 300;
    carouselRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  // SVG chart geometry
  const chartW = 520;
  const chartH = 210;
  const padL = 36;
  const padR = 20;
  const padT = 18;
  const padB = 34;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;

  const currentPoints = ACTIVITY_PERIODS[periodKey].points;

  const blueCoords = currentPoints.map((pt, idx) => ({
    x: padL + (idx / (currentPoints.length - 1)) * plotW,
    y: padT + plotH - (pt.studyHours / 100) * plotH,
  }));

  const greenCoords = currentPoints.map((pt, idx) => ({
    x: padL + (idx / (currentPoints.length - 1)) * plotW,
    y: padT + plotH - (pt.completionScore / 100) * plotH,
  }));

  const blueLinePath = buildSmoothPath(blueCoords);
  const blueAreaPath = `${blueLinePath} L ${blueCoords[blueCoords.length - 1].x} ${padT + plotH} L ${blueCoords[0].x} ${padT + plotH} Z`;

  const greenLinePath = buildSmoothPath(greenCoords);
  const greenAreaPath = `${greenLinePath} L ${greenCoords[greenCoords.length - 1].x} ${padT + plotH} L ${greenCoords[0].x} ${padT + plotH} Z`;

  const clampedIdx = Math.min(activeMonthIdx, currentPoints.length - 1);
  const activePoint = currentPoints[clampedIdx];
  const activeCoord = blueCoords[clampedIdx];

  return (
    <div className="w-full min-h-[calc(100vh-68px)] bg-bg-app transition-colors duration-200">
      {/* Top Subject Filter Strip */}
      <div className="bg-bg-surface border-b border-border-subtle px-4 lg:px-7 py-3">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
            {SUBJECT_TABS.map((tab) => {
              const isSelected = selectedSubject === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedSubject(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                    isSelected
                      ? 'bg-bg-surface border border-[#5B9BF3] text-primary shadow-sm font-semibold'
                      : 'bg-bg-surface border border-border-subtle text-text-secondary hover:bg-bg-hover'
                  }`}
                >
                  <span>{tab.label}</span>
                  {tab.live && (
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#E5484D] text-white text-[9px] font-bold leading-none uppercase">
                      <span className="w-1 h-1 rounded-full bg-white animate-pulse" />
                      LIVE
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => navigate('/explore-courses')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#6CC24A] hover:bg-[#5EB43C] text-white text-xs font-semibold shadow-sm transition-colors whitespace-nowrap"
          >
            <span>Add Subject</span>
            <MaterialIcon name="add_circle_outline" className="text-[16px]" />
          </button>
        </div>
      </div>

      {/* Main Dashboard Container */}
      <div className="max-w-[1440px] mx-auto px-4 lg:px-7 py-6 space-y-6">
        {/* Row 1: 3-Column Summary Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {/* Card 1: Experience XP & Points */}
          <div className="lg:col-span-4 bg-bg-surface rounded-2xl border border-border-subtle shadow-[0_6px_24px_rgba(15,23,42,0.04)] p-5 flex flex-col justify-between gap-4">
            <div className="grid grid-cols-2 gap-4 pt-1">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-10 flex items-center justify-center mb-1.5">
                  <svg viewBox="0 0 48 36" className="w-11 h-9">
                    <rect x="4" y="8" width="38" height="22" rx="4" fill="#34A853" transform="rotate(-8 23 19)" />
                    <rect x="6" y="10" width="34" height="18" rx="3" fill="#4ADE80" transform="rotate(-8 23 19)" />
                    <circle cx="23" cy="19" r="5" fill="#15803D" transform="rotate(-8 23 19)" />
                    <text x="20.5" y="22.5" fontSize="9" fontWeight="bold" fill="#FFFFFF">
                      $
                    </text>
                  </svg>
                </div>
                <span className="text-[11px] text-text-muted font-medium">Experience Dollar</span>
                <span className="text-[22px] font-bold text-primary leading-tight mt-0.5">
                  {xpDollars} XD
                </span>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-10 flex items-center justify-center mb-1.5">
                  <svg viewBox="0 0 48 36" className="w-11 h-9">
                    <ellipse cx="18" cy="26" rx="9" ry="4" fill="#D97706" />
                    <ellipse cx="18" cy="22" rx="9" ry="4" fill="#F59E0B" />
                    <ellipse cx="18" cy="18" rx="9" ry="4" fill="#FBBF24" />
                    <ellipse cx="30" cy="27" rx="9" ry="4" fill="#D97706" />
                    <ellipse cx="30" cy="23" rx="9" ry="4" fill="#F59E0B" />
                    <ellipse cx="30" cy="19" rx="9" ry="4" fill="#FBBF24" />
                    <ellipse cx="30" cy="15" rx="9" ry="4" fill="#FDE047" />
                  </svg>
                </div>
                <span className="text-[11px] text-text-muted font-medium">Experience Points</span>
                <span className="text-[22px] font-bold text-primary leading-tight mt-0.5">
                  {totalPoints} PTS
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  showToast('Opened Rewards & Achievements', 'success');
                  navigate('/achievements');
                }}
                className="py-2 px-4 rounded-full bg-[#6CC24A] hover:bg-[#5EB43C] text-white text-xs font-semibold shadow-sm transition-colors"
              >
                Redeem
              </button>
              <button
                type="button"
                onClick={() => {
                  setBonusPoints((p) => p + 5);
                  updateUser({ minutesCompletedToday: user.minutesCompletedToday + 10 });
                  showToast('+5 PTS collected! Daily study updated (+10m)', 'success');
                }}
                className="py-2 px-4 rounded-full bg-[#EEA236] hover:bg-[#DF9227] text-white text-xs font-semibold shadow-sm transition-colors"
              >
                Collect Points
              </button>
            </div>
          </div>

          {/* Card 2: Academic Advisor CTA */}
          <div className="lg:col-span-4 bg-bg-surface rounded-2xl border border-border-subtle shadow-[0_6px_24px_rgba(15,23,42,0.04)] p-5 flex flex-col items-center justify-center text-center">
            <h2 className="text-[18px] font-bold text-text-primary leading-snug max-w-[240px]">
              Schedule a call with an academic advisor
            </h2>
            <div className="flex items-center gap-2 mt-2.5 text-[11px] text-text-muted">
              <span>Powered by</span>
              <span className="inline-flex items-center gap-1 font-bold text-primary">
                <MaterialIcon name="school" className="text-[14px]" />
                BYTEPATH
              </span>
              <span className="text-border-strong">|</span>
              <span className="inline-flex items-center gap-1 font-medium text-text-secondary">
                <MaterialIcon name="event_available" className="text-[14px] text-primary" />
                Bookings
              </span>
            </div>
            <button
              type="button"
              onClick={() => setScheduleModalOpen(true)}
              className="mt-4 px-7 py-2.5 rounded-full bg-[#0B63CE] hover:bg-[#0953AE] text-white text-xs font-semibold shadow-sm transition-colors"
            >
              Schedule Now
            </button>
          </div>

          {/* Card 3: User Profile Summary */}
          <div className="md:col-span-2 lg:col-span-4 bg-bg-surface rounded-2xl border border-border-subtle shadow-[0_6px_24px_rgba(15,23,42,0.04)] p-5 flex flex-col justify-between gap-4">
            <div className="flex items-center gap-4">
              <SafeImage
                src={USER_AVATAR_URL}
                alt={user.name}
                className="w-16 h-16 rounded-full object-cover ring-2 ring-border-subtle flex-shrink-0"
              />
              <div className="min-w-0">
                <h3 className="text-[18px] font-bold text-text-primary truncate">{user.name}</h3>
                <button
                  type="button"
                  onClick={() => navigate('/profile')}
                  className="text-xs text-primary underline hover:opacity-80 font-medium mt-0.5"
                >
                  Edit profile
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-1 border-t border-border-subtle">
              <div className="pt-2">
                <span className="text-[11px] text-text-muted font-medium block">Total Course</span>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span className="text-[22px] font-bold text-[#E69A28] leading-none">24</span>
                  <span className="text-xs text-[#E69A28] font-medium">Course</span>
                </div>
              </div>
              <div className="pt-2">
                <span className="text-[11px] text-text-muted font-medium block">
                  Total Certificates
                </span>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span className="text-[22px] font-bold text-[#6CC24A] leading-none">
                    {completedCerts}
                  </span>
                  <span className="text-xs text-[#6CC24A] font-medium">Certifications</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Row 2: Recommended Courses Carousel */}
        <section className="space-y-3.5">
          <div className="flex items-center justify-between">
            <h2 className="text-[18px] font-bold text-text-primary">Recommended Courses</h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollCarousel('left')}
                className="w-8 h-8 rounded-full bg-bg-surface border border-border-subtle hover:bg-bg-elevated text-text-secondary flex items-center justify-center shadow-sm transition-colors"
                aria-label="Scroll courses left"
              >
                <MaterialIcon name="chevron_left" className="text-[18px]" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel('right')}
                className="w-8 h-8 rounded-full bg-bg-surface border border-border-subtle hover:bg-bg-elevated text-text-secondary flex items-center justify-center shadow-sm transition-colors"
                aria-label="Scroll courses right"
              >
                <MaterialIcon name="chevron_right" className="text-[18px]" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth pb-1"
          >
            {filteredRecommended.map((course) => (
              <div
                key={course.id}
                className="min-w-[270px] sm:min-w-[290px] lg:min-w-[300px] flex-1 rounded-2xl bg-gradient-to-br from-[#6EEAC8] to-[#5CE0BC] dark:bg-none dark:bg-[#171717] dark:border dark:border-[#333333] p-4 shadow-[0_6px_18px_rgba(92,224,188,0.25)] dark:shadow-none flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-[11px] font-medium text-[#000000]/80 dark:text-[#D1D5DB]">
                      Instructor
                    </span>
                    <SafeImage
                      src={course.instructorAvatar}
                      alt={course.instructorName}
                      className="w-7 h-7 rounded-full object-cover border-2 border-white/80 dark:border-[#333333] flex-shrink-0"
                    />
                    {course.live && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#E5484D] text-white text-[9px] font-bold uppercase tracking-wide">
                        <span className="w-1 h-1 rounded-full bg-white animate-pulse" />
                        LIVE
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      showToast(`Starting "${course.title}"`, 'success');
                      navigate('/my-learning');
                    }}
                    className="px-4 py-1.5 rounded-full bg-[#EEA236] hover:bg-[#DF9227] text-white text-xs font-semibold shadow-sm transition-colors flex-shrink-0"
                  >
                    Start
                  </button>
                </div>

                <h3 className="text-[16px] font-bold text-[#000000] dark:text-white truncate">
                  {course.title}
                </h3>

                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-[#262626] dark:border dark:border-[#333333] text-[11px] font-medium text-[#334155] dark:text-[#D1D5DB] shadow-sm">
                    <MaterialIcon name="schedule" className="text-[15px] text-[#EA580C] dark:text-[#FBBF24]" />
                    <span>
                      {course.hoursTaken} Hour Taken / {course.totalHours} Hour
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Row 3: Your Classes + Learning Activities Chart */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Your Classes */}
          <div className="lg:col-span-6 bg-bg-surface rounded-2xl border border-border-subtle shadow-[0_6px_24px_rgba(15,23,42,0.04)] p-6 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[18px] font-bold text-text-primary">Your Classes</h2>
              <div className="flex items-center gap-2">
                {(['all', 'live', 'upcoming'] as const).map((filter) => {
                  const active = classFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setClassFilter(filter)}
                      className={`px-3.5 py-1 rounded-full text-xs font-medium capitalize transition-all ${
                        active
                          ? 'bg-bg-surface border border-primary text-primary shadow-sm font-semibold'
                          : 'bg-bg-surface border border-border-subtle text-text-muted hover:bg-bg-hover'
                      }`}
                    >
                      {filter}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              {filteredClasses.map((cls) => (
                <div
                  key={cls.id}
                  onClick={() => navigate('/my-learning')}
                  className="rounded-2xl bg-bg-surface border border-border-subtle shadow-[0_4px_16px_rgba(15,23,42,0.05)] hover:border-border-strong hover:shadow-md p-4 transition-all cursor-pointer space-y-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-xl ${cls.iconBg} ${cls.iconColor} flex items-center justify-center flex-shrink-0`}
                      >
                        <MaterialIcon name={cls.icon} className="text-[20px]" />
                      </div>
                      <h3 className="text-[15px] font-semibold text-text-primary truncate">
                        {cls.title}
                      </h3>
                    </div>
                    {cls.status === 'live' && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FEE2E2] text-[#DC2626] dark:bg-red-950/60 dark:text-red-300 text-[10px] font-bold uppercase flex-shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626] dark:bg-red-400 animate-pulse" />
                        Live
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-text-secondary">
                    <span className="inline-flex items-center gap-1.5">
                      <MaterialIcon name="schedule" className="text-[16px] text-[#D97706]" />
                      <span>{cls.duration}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MaterialIcon name="menu_book" className="text-[16px] text-[#D97706]" />
                      <span>{cls.lessons} Lessons</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MaterialIcon name="assignment" className="text-[16px] text-[#D97706]" />
                      <span>{cls.assignments} Assignments</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MaterialIcon name="group" className="text-[16px] text-[#D97706]" />
                      <span>{cls.students} Students</span>
                    </span>
                  </div>
                </div>
              ))}

              {filteredClasses.length === 0 && (
                <div className="py-10 text-center rounded-2xl bg-surface-container-low border border-dashed border-border-strong">
                  <p className="text-sm text-text-muted">No classes match the selected filter.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSubject('all');
                      setClassFilter('all');
                    }}
                    className="mt-2 text-xs font-semibold text-primary hover:underline"
                  >
                    Reset filters
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right: Learning Activities Area Chart */}
          <div className="lg:col-span-6 bg-bg-surface rounded-2xl border border-border-subtle shadow-[0_6px_24px_rgba(15,23,42,0.04)] p-6 flex flex-col justify-between">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-[18px] font-bold text-text-primary">Learning Activities</h2>
                <p className="text-xs text-text-muted mt-0.5">Total time &amp; course completion</p>
              </div>
              <button
                type="button"
                onClick={() => setPeriodKey((prev) => (prev === 'h2' ? 'h1' : 'h2'))}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-bg-surface border border-border-subtle hover:bg-bg-hover text-text-secondary text-xs font-medium transition-colors"
              >
                <span>Select Date ({ACTIVITY_PERIODS[periodKey].label})</span>
                <MaterialIcon name="calendar_today" className="text-[14px]" />
              </button>
            </div>

            <div className="relative mt-4">
              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                className="w-full h-[230px] overflow-visible select-none"
                role="img"
                aria-label="Learning Activities Area Chart"
              >
                <defs>
                  <linearGradient id="greenWaveGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#B9F69A" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#DCFCE7" stopOpacity="0.1" />
                  </linearGradient>
                  <linearGradient id="blueWaveGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7BB5FF" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#DBEAFE" stopOpacity="0.12" />
                  </linearGradient>
                </defs>

                {/* Horizontal Grid Lines & Y Labels */}
                {[0, 20, 40, 60, 80, 100].map((val) => {
                  const y = padT + plotH - (val / 100) * plotH;
                  return (
                    <g key={val}>
                      <line
                        x1={padL}
                        y1={y}
                        x2={chartW - padR}
                        y2={y}
                        className="stroke-border-subtle"
                        strokeWidth="1"
                      />
                      <text
                        x={padL - 10}
                        y={y + 3.5}
                        textAnchor="end"
                        fontSize="10"
                        className="fill-text-muted"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })}

                {/* Green Area Wave */}
                <path d={greenAreaPath} fill="url(#greenWaveGrad)" />
                {/* Blue Area Wave */}
                <path d={blueAreaPath} fill="url(#blueWaveGrad)" />

                {/* Active Vertical Dashed Guide & Tooltip */}
                {activeCoord && activePoint && (
                  <g>
                    <line
                      x1={activeCoord.x}
                      y1={activeCoord.y}
                      x2={activeCoord.x}
                      y2={padT + plotH}
                      className="stroke-text-secondary"
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                    />
                    <circle
                      cx={activeCoord.x}
                      cy={activeCoord.y}
                      r="4"
                      className="fill-primary stroke-bg-surface"
                      strokeWidth="2"
                    />
                    <g transform={`translate(${activeCoord.x}, ${activeCoord.y - 24})`}>
                      <rect
                        x="-32"
                        y="-11"
                        width="64"
                        height="22"
                        rx="11"
                        className="fill-bg-surface stroke-border-subtle"
                        strokeWidth="1"
                      />
                      <text
                        x="0"
                        y="3.5"
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="600"
                        className="fill-text-primary"
                      >
                        {activePoint.studyHours} Hours
                      </text>
                    </g>
                  </g>
                )}

                {/* X-Axis Month Labels + Interactive Hit Targets */}
                {currentPoints.map((pt, idx) => {
                  const cx = blueCoords[idx].x;
                  const isActive = idx === clampedIdx;
                  return (
                    <g
                      key={pt.month}
                      className="cursor-pointer"
                      onClick={() => setActiveMonthIdx(idx)}
                      onMouseEnter={() => setActiveMonthIdx(idx)}
                    >
                      <rect
                        x={cx - plotW / (currentPoints.length * 2)}
                        y={padT}
                        width={plotW / currentPoints.length}
                        height={plotH + 26}
                        fill="transparent"
                      />
                      <text
                        x={cx}
                        y={padT + plotH + 20}
                        textAnchor="middle"
                        fontSize="10.5"
                        fontWeight={isActive ? '600' : '400'}
                        className={isActive ? 'fill-text-primary' : 'fill-text-muted'}
                      >
                        {pt.month}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="flex justify-center pt-2">
              <span className="w-4 h-1 rounded-full bg-[#334155] dark:bg-[#9CA3AF]" />
            </div>
          </div>
        </section>
      </div>

      {/* Schedule Academic Advisor Modal */}
      {scheduleModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4"
          onClick={() => setScheduleModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-bg-surface border border-border-subtle shadow-2xl p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-bold text-text-primary">Schedule Academic Advisor</h3>
              <button
                type="button"
                onClick={() => setScheduleModalOpen(false)}
                className="p-1 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-elevated"
              >
                <MaterialIcon name="close" className="text-[20px]" />
              </button>
            </div>
            <p className="text-xs text-text-muted">
              Pick a 1-on-1 mentorship slot to review your roadmap and course progress.
            </p>
            <div className="space-y-2">
              {[
                'Tomorrow, 10:00 AM',
                'Tomorrow, 3:30 PM',
                'Friday, 11:00 AM',
                'Monday, 2:00 PM',
              ].map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl border text-xs font-medium transition-colors ${
                    selectedSlot === slot
                      ? 'border-primary bg-bg-hover text-primary font-semibold'
                      : 'border-border-subtle bg-surface-container-low text-text-secondary hover:bg-bg-elevated'
                  }`}
                >
                  <span>{slot}</span>
                  {selectedSlot === slot && (
                    <MaterialIcon name="check_circle" filled className="text-[16px]" />
                  )}
                </button>
              ))}
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setScheduleModalOpen(false)}
                className="px-4 py-2 rounded-full bg-bg-elevated text-text-secondary text-xs font-semibold hover:bg-surface-container-highest"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setScheduleModalOpen(false);
                  showToast(`Advisor call booked for ${selectedSlot}`, 'success');
                }}
                className="px-5 py-2 rounded-full bg-[#0B63CE] hover:bg-[#0953AE] text-white text-xs font-semibold"
              >
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
