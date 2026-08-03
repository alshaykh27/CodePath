import {
  Layout,
  Server,
  Smartphone,
  Brain,
  Boxes,
  Database,
  ShieldCheck,
  Gamepad2,
  Cloud,
} from "lucide-react";

/**
 * بيانات المجالات البرمجية.
 * لإضافة مجال جديد يكفي إضافة كائن هنا + ملف خريطة طريق في data/roadmaps/.
 */
export const fields = [
  {
    id: "frontend",
    name: "تطوير الواجهات الأمامية",
    nameEn: "Frontend Development",
    description:
      "ابنِ واجهات مستخدم سريعة وتفاعلية وأنيقة باستخدام HTML و CSS و JavaScript وأفضل الأطر الحديثة.",
    descriptionEn:
      "Build fast, interactive, and elegant user interfaces using HTML, CSS, JavaScript, and the best modern frameworks.",
    icon: Layout,
    color: "#6d5df6",
    gradient: "from-indigo-500 to-violet-600",
    skillsCount: 12,
    duration: "6-9 أشهر",
    durationEn: "6-9 months",
  },
  {
    id: "backend",
    name: "تطوير الواجهات الخلفية",
    nameEn: "Backend Development",
    description:
      "تعلّم بناء الخوادم وقواعد البيانات والـ APIs التي تشغّل التطبيقات من خلف الكواليس.",
    descriptionEn:
      "Learn to build the servers, databases, and APIs that power applications behind the scenes.",
    icon: Server,
    color: "#22d3ee",
    gradient: "from-cyan-400 to-sky-600",
    skillsCount: 11,
    duration: "7-10 أشهر",
    durationEn: "7-10 months",
  },
  {
    id: "mobile",
    name: "تطوير تطبيقات الموبايل",
    nameEn: "Mobile Development",
    description:
      "صنع تطبيقات أندرويد و iOS احترافية بأحدث التقنيات مثل Flutter و React Native.",
    descriptionEn:
      "Build professional Android and iOS apps with modern technologies like Flutter and React Native.",
    icon: Smartphone,
    color: "#34d399",
    gradient: "from-emerald-400 to-teal-600",
    skillsCount: 9,
    duration: "6-9 أشهر",
    durationEn: "6-9 months",
  },
  {
    id: "ai-ml",
    name: "الذكاء الاصطناعي والتعلم الآلي",
    nameEn: "AI & Machine Learning",
    description:
      "تعلّم أساسيات الذكاء الاصطناعي وبناء نماذج التعلم الآلي والتعلم العميق والـ LLMs.",
    descriptionEn:
      "Learn AI fundamentals and build machine learning, deep learning, and LLM models.",
    icon: Brain,
    color: "#f472b6",
    gradient: "from-pink-500 to-rose-600",
    skillsCount: 10,
    duration: "10-14 شهر",
    durationEn: "10-14 months",
  },
  {
    id: "devops",
    name: "ديف أوبس (DevOps)",
    nameEn: "DevOps & Automation",
    description:
      "أتمتة النشر وإدارة البنية التحتية ومراقبة الأنظمة باستخدام Docker و Kubernetes و CI/CD.",
    descriptionEn:
      "Automate deployment, manage infrastructure, and monitor systems with Docker, Kubernetes, and CI/CD.",
    icon: Boxes,
    color: "#fb923c",
    gradient: "from-orange-400 to-amber-600",
    skillsCount: 10,
    duration: "8-12 شهر",
    durationEn: "8-12 months",
  },
  {
    id: "data-science",
    name: "علوم البيانات",
    nameEn: "Data Science",
    description:
      "تحليل البيانات واستخراج الرؤى وبناء التصورات والتحليلات الإحصائية باستخدام Python.",
    descriptionEn:
      "Analyze data, extract insights, and build visualizations and statistical analyses using Python.",
    icon: Database,
    color: "#a78bfa",
    gradient: "from-purple-400 to-fuchsia-600",
    skillsCount: 9,
    duration: "8-12 شهر",
    durationEn: "8-12 months",
  },
  {
    id: "cybersecurity",
    name: "الأمن السيبراني",
    nameEn: "Cybersecurity",
    description:
      "حماية الأنظمة والشبكات من الاختراق وتعلم أدوات وأخلاقيات اختبار الاختراق.",
    descriptionEn:
      "Protect systems and networks from attacks while learning penetration testing tools and ethics.",
    icon: ShieldCheck,
    color: "#f87171",
    gradient: "from-red-400 to-rose-600",
    skillsCount: 10,
    duration: "10-14 شهر",
    durationEn: "10-14 months",
  },
  {
    id: "game",
    name: "تطوير الألعاب",
    nameEn: "Game Development",
    description:
      "تصميم وبرمجة الألعاب ثنائية وثلاثية الأبعاد باستخدام Unity و Godot والمنطق البرمجي للألعاب.",
    descriptionEn:
      "Design and program 2D and 3D games using Unity, Godot, and game programming logic.",
    icon: Gamepad2,
    color: "#4ade80",
    gradient: "from-green-400 to-emerald-600",
    skillsCount: 8,
    duration: "8-12 شهر",
    durationEn: "8-12 months",
  },
  {
    id: "cloud",
    name: "الحوسبة السحابية",
    nameEn: "Cloud Computing",
    description:
      "تصميم وإدارة البنية التحتية على السحابة مع AWS و Azure و Google Cloud.",
    descriptionEn:
      "Design and manage cloud infrastructure with AWS, Azure, and Google Cloud.",
    icon: Cloud,
    color: "#60a5fa",
    gradient: "from-blue-400 to-indigo-600",
    skillsCount: 9,
    duration: "7-10 أشهر",
    durationEn: "7-10 months",
  },
];

/** الحصول على مجال حسب المعرّف */
export const getFieldById = (id) => fields.find((f) => f.id === id);
