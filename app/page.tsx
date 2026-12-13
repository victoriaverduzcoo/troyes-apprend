
"use client";
import dynamic from "next/dynamic";

const ExploreMap = dynamic(() => import("@/components/ExploreMap"), {
  ssr: false,
});
import { useEffect, useState } from "react";

const activities = [
  {
  title: "French Conversation Club",
  category: "Languages",
  place: "Médiathèque Jacques Chirac",
  date: "Every Wednesday",
  time: "17:00 – 18:30",
  price: "Free",
  description:
    "Practice your French inull) a friendly environment, meet new people and improve your conversational skills through informal discussions.",
  organizer: "Troyes Learning Community",
  registration: "No registration required",
  color: "bg-[#E8E9DC]",
},
  {
  title: "Introduction to Photography",
  category: "Arts & Design",
  place: "Maison du Boulanger",
  date: "December 12",
  time: "14:00 – 16:00",
  price: "€8",
  description:
    "Discover the basics of photography, experiment with composition and light, and learn how to tell stories through images.",
  organizer: "Troyes Learning Community",
  registration: "Registration required",
  color: "bg-[#FFC746]",
},
  {
  title: "Discover Graphic Design",
  category: "Arts & Design",
  place: "Le Signe",
  date: "December 15",
  time: "10:00 – 12:00",
  price: "Free",
  description:
    "Explore the world of graphic design through typography, visual identity and poster composition in this introductory creative session.",
  organizer: "Troyes Learning Community",
  registration: "No registration required",
  color: "bg-[#96E0DC]",
},
  {
  title: "Digital Skills for Everyone",
  category: "Technology",
  place: "Espace Argence",
  date: "December 18",
  time: "15:00 – 17:00",
  price: "Free",
  description:
    "Learn essential digital skills, discover useful online tools and build confidence using technology in everyday life.",
  organizer: "Troyes Learning Community",
  registration: "Registration required",
  color: "bg-[#FAA9CD]",
},
];

const categories = [
  "All",
  "Arts & Design",
  "Languages",
  "Technology",
  "Culture",
];
const learningCategories = [
  "Languages",
  "Arts & Design",
  "Technology",
  "Academic Support",
  "Music",
  "Sports & Wellness",
  "Other",
];

const learningLevels = [
  "Beginner",
  "Intermediate",
  "Advanced",
  "All levels",
];

const learningTypes = [
  "I want to learn",
  "I can teach",
];

const places = [
  {
    name: "Le Signe",
    type: "Centre national du graphisme",
    icon: "✳",
  },
  {
    name: "Médiathèque Jacques Chirac",
    type: "Library & learning",
    icon: "▤",
  },
  {
    name: "Université de Technologie de Troyes",
    type: "University",
    icon: "⌂",
  },
];
const translations = {
  English: {
    myProfile: "My Profile",
    discover: "Discover",
    explore: "Explore",
    askAI: "Ask AI",
    learnTogether: "Learn Together",
    publish: "Publish an activity",

    heroLabel: "A city full of possibilities",
    heroTitle: "Your city has",
    heroTitleEnd: "more to teach.",
    heroDescription: "Discover activities, places and people that make learning part of everyday life in Troyes.",
    heroButton: "Explore opportunities",
    heroSlogan: "Learn something. Discover somewhere. Meet someone.",
    worldKnowledge: "A world of knowledge",
    rightAround: "Right around you.",

    discoverLabel: "Find your next experience",
    discoverTitle: "What would you like to learn?",
    discoverDescription: "Explore opportunities and find something that inspires you.",
    searchPlaceholder: "Try photography, French, design...",
    clearSearch: "Clear search",
    price: "Price:",
    all: "All",
    free: "Free",
    paid: "Paid", 
    sortBy: "Sort by:",
    soonest: "Soonest first",
    latest: "Latest first",
    noActivities: "No activities found.",
    noActivitiesDescription: "Try another search or category.",
    resetFilters: "Reset filters",
    demoNotice: "Demonstration content — activities and schedules are not yet verified.",
    aiLabel: "A smarter way to discover",
aiTitle: "Not sure where to start?",
aiDescription: "Tell us what interests you. Our assistant will help you find learning opportunities that match your curiosity.",
aiPlaceholder: "I want to learn something new...",
aiButton: "Ask AI",
aiAssistant: "Your learning assistant",
aiDisclaimer: "Recommendations are based on activities currently listed on the platform.",
communityLabel: "Community learning",
communityTitle: "Learn Together.",
communityDescription: "Share what you want to learn, offer your knowledge and connect with people in Troyes.",
createPost: "+ Create a post",
createLearningPost: "Create a learning post",
createPostDescription: "Tell the community what you want to learn or what you can teach.",
whatToDo: "What would you like to do?",
titleLabel: "Title",
categoryLabel: "Category",
levelLabel: "Level",
learningFormat: "Learning format",
budget: "Budget",
availability: "Availability",
yourName: "Your name",
descriptionLabel: "Description",
publishPost: "Publish post",
cancel: "Cancel",
communityBoard: "Community board",
communityReplies: "Community replies",
writeReply: "Write a reply...",
postReply: "Post reply",
postedBy: "Posted by:",
format: "Format:",
orgLabel: "For organizations",
orgTitle: "Have something to teach?",
orgDescription: "Bring your workshops, courses and activities to more people across Troyes.",
closeForm: "Close form",
createActivity: "Create a new activity",
shareOpportunity: "Share a learning opportunity with the Troyes community.",
activityTitle: "Activity title",
activityPlaceholder: "e.g. Creative Photography Workshop",
location: "Location",
locationPlaceholder: "Activity location in Troyes",
date: "Date",
time: "Time",
pricePlaceholder: "Free or €10",
descriptionPlaceholder: "Tell people what they will learn...",
organization: "Organization",
organizationPlaceholder: "Organization name",
registration: "Registration",
noRegistration: "No registration required",
registrationRequired: "Registration required",
publishActivity: "Publish activity",
dashboard: "Organization dashboard",
myActivities: "My activities",
published: "published",
emptyActivities: "You haven't published any activities yet.",
edit: "Edit",
delete: "Delete",
profileTitle: "Your learning profile",
profileDescription: "Tell the community a little about yourself.",
profileName: "Your name",
profileLocation: "Location",
profileBio: "About me",
profileInterests: "What I want to learn",
profileSkills: "What I can teach",
profileSave: "Save profile",
profileEdit: "Edit profile",
profileEmpty: "Your profile is waiting to be created.",
  },

  Español: {
    myProfile: "Mi perfil",
    discover: "Descubrir",
    explore: "Explorar",
    askAI: "Preguntar a la IA",
    learnTogether: "Aprender juntos",
    publish: "Publicar una actividad",

    heroLabel: "Una ciudad llena de posibilidades",
    heroTitle: "Tu ciudad tiene",
    heroTitleEnd: "mucho que enseñar.",
    heroDescription: "Descubre actividades, lugares y personas que hacen del aprendizaje parte de la vida cotidiana en Troyes.",
    heroButton: "Explorar oportunidades",
    heroSlogan: "Aprende algo. Descubre un lugar. Conoce a alguien.",
    worldKnowledge: "Un mundo de conocimiento",
    rightAround: "Justo a tu alrededor.",

    discoverLabel: "Encuentra tu próxima experiencia",
    discoverTitle: "¿Qué te gustaría aprender?",
    discoverDescription: "Explora oportunidades y encuentra algo que te inspire.",
    searchPlaceholder: "Prueba fotografía, francés, diseño...",
    clearSearch: "Borrar búsqueda",
    price: "Precio:",
    all: "Todas",
    free: "Gratis",
    paid: "De pago",
    sortBy: "Ordenar por:",
    soonest: "Más próximas",
    latest: "Más lejanas",
    noActivities: "No se encontraron actividades.",
    noActivitiesDescription: "Prueba otra búsqueda o categoría.",
    resetFilters: "Restablecer filtros",
    demoNotice: "Contenido de demostración: las actividades y sus horarios aún no están verificados.",
    aiLabel: "Una forma más inteligente de descubrir",
aiTitle: "¿No sabes por dónde empezar?",
aiDescription: "Cuéntanos qué te interesa. Nuestro asistente te ayudará a encontrar oportunidades de aprendizaje que despierten tu curiosidad.",
aiPlaceholder: "Quiero aprender algo nuevo...",
aiButton: "Preguntar a la IA",
aiAssistant: "Tu asistente de aprendizaje",
aiDisclaimer: "Las recomendaciones se basan en las actividades publicadas actualmente en la plataforma.",
communityLabel: "Aprendizaje en comunidad",
communityTitle: "Aprendamos juntos.",
communityDescription: "Comparte lo que quieres aprender, ofrece tus conocimientos y conecta con personas en Troyes.",
createPost: "+ Crear publicación",
createLearningPost: "Crear una publicación",
createPostDescription: "Cuéntale a la comunidad qué quieres aprender o qué puedes enseñar.",
whatToDo: "¿Qué te gustaría hacer?",
titleLabel: "Título",
categoryLabel: "Categoría",
levelLabel: "Nivel",
learningFormat: "Modalidad de aprendizaje",
budget: "Presupuesto",
availability: "Disponibilidad",
yourName: "Tu nombre",
descriptionLabel: "Descripción",
publishPost: "Publicar",
cancel: "Cancelar",
communityBoard: "Tablón de la comunidad",
communityReplies: "Respuestas de la comunidad",
writeReply: "Escribe una respuesta...",
postReply: "Responder",
postedBy: "Publicado por:",
format: "Modalidad:",
orgLabel: "Para organizaciones",
orgTitle: "¿Tienes algo que enseñar?",
orgDescription: "Acerca tus talleres, cursos y actividades a más personas en Troyes.",
closeForm: "Cerrar formulario",
createActivity: "Crear una actividad",
shareOpportunity: "Comparte una oportunidad de aprendizaje con la comunidad de Troyes.",
activityTitle: "Nombre de la actividad",
activityPlaceholder: "Ej. Taller de fotografía creativa",
location: "Lugar",
locationPlaceholder: "Lugar de la actividad en Troyes",
date: "Fecha",
time: "Hora",
pricePlaceholder: "Gratis o 10 €",
descriptionPlaceholder: "Cuéntales qué aprenderán...",
organization: "Organización",
organizationPlaceholder: "Nombre de la organización",
registration: "Inscripción",
noRegistration: "No se requiere inscripción",
registrationRequired: "Inscripción obligatoria",
publishActivity: "Publicar actividad",
dashboard: "Panel de organizaciones",
myActivities: "Mis actividades",
published: "publicadas",
emptyActivities: "Todavía no has publicado ninguna actividad.",
edit: "Editar",
delete: "Eliminar",

profileTitle: "Tu perfil de aprendizaje",
profileDescription: "Cuéntale un poco sobre ti a la comunidad.",
profileName: "Tu nombre",
profileLocation: "Ubicación",
profileBio: "Sobre mí",
profileInterests: "Qué quiero aprender",
profileSkills: "Qué puedo enseñar",
profileSave: "Guardar perfil",
profileEdit: "Editar perfil",
profileEmpty: "Tu perfil está esperando a ser creado.",
  },

  Français: {
    myProfile: "Mon profil",
    discover: "Découvrir",
    explore: "Explorer",
    askAI: "Demander à l'IA",
    learnTogether: "Apprendre ensemble",
    publish: "Publier une activité",

    heroLabel: "Une ville pleine de possibilités",
    heroTitle: "Votre ville a",
    heroTitleEnd: "tant à vous apprendre.",
    heroDescription: "Découvrez des activités, des lieux et des personnes qui font de l'apprentissage une partie du quotidien à Troyes.",
    heroButton: "Explorer les opportunités",
    heroSlogan: "Apprenez quelque chose. Découvrez un lieu. Rencontrez quelqu'un.",
    worldKnowledge: "Un monde de connaissances",
    rightAround: "Juste autour de vous.",

    discoverLabel: "Trouvez votre prochaine expérience",
    discoverTitle: "Qu'aimeriez-vous apprendre ?",
    discoverDescription: "Explorez les opportunités et trouvez de quoi vous inspirer.",
    searchPlaceholder: "Essayez photographie, français, design...",
    clearSearch: "Effacer la recherche",
    price: "Prix :",
    all: "Toutes",
    free: "Gratuit",
    paid: "Payant",
    sortBy: "Trier par :",
    soonest: "Les plus proches",
    latest: "Les plus éloignées",
    noActivities: "Aucune activité trouvée.",
    noActivitiesDescription: "Essayez une autre recherche ou catégorie.",
    resetFilters: "Réinitialiser les filtres",
    demoNotice: "Contenu de démonstration — les activités et leurs horaires ne sont pas encore vérifiés.",
    aiLabel: "Une façon plus intelligente de découvrir",
aiTitle: "Vous ne savez pas par où commencer ?",
aiDescription: "Dites-nous ce qui vous intéresse. Notre assistant vous aidera à trouver des opportunités d'apprentissage adaptées à votre curiosité.",
aiPlaceholder: "J'aimerais apprendre quelque chose de nouveau...",
aiButton: "Demander à l'IA",
aiAssistant: "Votre assistant d'apprentissage",
aiDisclaimer: "Les recommandations sont basées sur les activités actuellement publiées sur la plateforme.",
communityLabel: "Apprentissage communautaire",
communityTitle: "Apprenons ensemble.",
communityDescription: "Partagez ce que vous souhaitez apprendre, proposez vos connaissances et rencontrez des personnes à Troyes.",
createPost: "+ Créer une publication",
createLearningPost: "Créer une publication",
createPostDescription: "Dites à la communauté ce que vous souhaitez apprendre ou enseigner.",
whatToDo: "Que souhaitez-vous faire ?",
titleLabel: "Titre",
categoryLabel: "Catégorie",
levelLabel: "Niveau",
learningFormat: "Format d'apprentissage",
budget: "Budget",
availability: "Disponibilité",
yourName: "Votre nom",
descriptionLabel: "Description",
publishPost: "Publier",
cancel: "Annuler",
communityBoard: "Espace communautaire",
communityReplies: "Réponses de la communauté",
writeReply: "Écrivez une réponse...",
postReply: "Envoyer",
postedBy: "Publié par :",
format: "Format :",
orgLabel: "Pour les organisations",
orgTitle: "Vous avez quelque chose à enseigner ?",
orgDescription: "Faites découvrir vos ateliers, cours et activités à davantage de personnes à Troyes.",
closeForm: "Fermer le formulaire",
createActivity: "Créer une activité",
shareOpportunity: "Partagez une opportunité d'apprentissage avec la communauté de Troyes.",
activityTitle: "Titre de l'activité",
activityPlaceholder: "Ex. Atelier de photographie créative",
location: "Lieu",
locationPlaceholder: "Lieu de l'activité à Troyes",
date: "Date",
time: "Heure",
pricePlaceholder: "Gratuit ou 10 €",
descriptionPlaceholder: "Expliquez ce que les participants vont apprendre...",
organization: "Organisation",
organizationPlaceholder: "Nom de l'organisation",
registration: "Inscription",
noRegistration: "Aucune inscription nécessaire",
registrationRequired: "Inscription obligatoire",
publishActivity: "Publier l'activité",
dashboard: "Espace des organisations",
myActivities: "Mes activités",
published: "publiées",
emptyActivities: "Vous n'avez encore publié aucune activité.",
edit: "Modifier",
delete: "Supprimer",
profileTitle: "Votre profil d'apprentissage",
profileDescription: "Présentez-vous à la communauté.",
profileName: "Votre nom",
profileLocation: "Ville",
profileBio: "À propos de moi",
profileInterests: "Ce que je souhaite apprendre",
profileSkills: "Ce que je peux enseigner",
profileSave: "Enregistrer le profil",
profileEdit: "Modifier le profil",
profileEmpty: "Votre profil n'a pas encore été créé.",
  },
};

export default function Home() {
  const [language, setLanguage] = useState("English");
  const t = translations[language as keyof typeof translations];
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [priceFilter, setPriceFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("Soonest");
  const [selectedActivity, setSelectedActivity] = useState<(typeof activities)[number] | null>(null);
  const [showRegistration, setShowRegistration] = useState(false);
  const [registrationName, setRegistrationName] = useState("");
const [registrationEmail, setRegistrationEmail] = useState("");
const [registrationSubmitted, setRegistrationSubmitted] = useState(false);
const [showPublishForm, setShowPublishForm] = useState(false);
const [publishedActivities, setPublishedActivities] = useState<typeof activities>([]);
const [publishedActivitiesLoaded, setPublishedActivitiesLoaded] = useState(false);
const [editingIndex, setEditingIndex] = useState<number | null>(null);
const [newTitle, setNewTitle] = useState("");
const [newCategory, setNewCategory] = useState("Arts & Design");
const [newPlace, setNewPlace] = useState("");
const [newDate, setNewDate] = useState("");
const [newTime, setNewTime] = useState("");
const [newPrice, setNewPrice] = useState("Free");
const [newDescription, setNewDescription] = useState("");
const [newOrganizer, setNewOrganizer] = useState("");
const [newRegistration, setNewRegistration] = useState("No registration required");
const [aiQuestion, setAiQuestion] = useState("");
const [aiAnswer, setAiAnswer] = useState("");
const [aiResults, setAiResults] = useState<(typeof activities)[number][]>([]);
const [learningPosts, setLearningPosts] = useState<
  {
    type: string;
    title: string;
    category: string;
    level: string;
    mode: string;
    price: string;
    availability: string;
    description: string;
    author: string;
        replies: {
      author: string;
      message: string;
    }[];
  }[]
>([]);
const [learningPostsLoaded, setLearningPostsLoaded] = useState(false);
useEffect(() => {
  const savedPosts = localStorage.getItem("troyes-learning-posts");

  if (savedPosts) {
    setLearningPosts(JSON.parse(savedPosts));
  }
  setLearningPostsLoaded(true);
}, []);

useEffect(() => {
  if (!learningPostsLoaded) return;

  localStorage.setItem(
    "troyes-learning-posts",
    JSON.stringify(learningPosts)
  );
}, [learningPosts, learningPostsLoaded]);

useEffect(() => {
  const savedActivities = localStorage.getItem("troyes-published-activities");

  if (savedActivities) {
    setPublishedActivities(JSON.parse(savedActivities));
  }

  setPublishedActivitiesLoaded(true);
}, []); 

useEffect(() => {
  if (!publishedActivitiesLoaded) return;

  localStorage.setItem(
    "troyes-published-activities",
    JSON.stringify(publishedActivities)
  );
}, [publishedActivities, publishedActivitiesLoaded]);


const [showLearningForm, setShowLearningForm] = useState(false);
const [learningType, setLearningType] = useState("I want to learn");
const [learningTitle, setLearningTitle] = useState("");
const [learningCategory, setLearningCategory] = useState("Languages");
const [learningLevel, setLearningLevel] = useState("Beginner");
const [learningMode, setLearningMode] = useState("In person");
const [learningPrice, setLearningPrice] = useState("Free");
const [learningAvailability, setLearningAvailability] = useState("");
const [learningDescription, setLearningDescription] = useState("");
const [learningAuthor, setLearningAuthor] = useState("");
const [replyAuthor, setReplyAuthor] = useState("");
const [replyMessage, setReplyMessage] = useState("");
const closeActivity = () => {
  setSelectedActivity(null);
  setShowRegistration(false);
  setRegistrationName("");
  setRegistrationEmail("");
  setRegistrationSubmitted(false);
};

  const allActivities = [...activities, ...publishedActivities];

const filteredActivities = allActivities.filter((activity) => {
  const matchesCategory =
    category === "All" || activity.category === category;

  const matchesPrice =
    priceFilter === "All" ||
    (priceFilter === "Free" && activity.price.toLowerCase().includes("free")) ||
    (priceFilter === "Paid" && !activity.price.toLowerCase().includes("free"));

  const text =
    `${activity.title} ${activity.category} ${activity.place}`.toLowerCase();

  return (
    matchesCategory &&
    matchesPrice &&
    text.includes(search.toLowerCase())
  );
});

const sortedActivities = [...filteredActivities].sort((a, b) => {
  const getDate = (date: string) => {
    if (date === "Every Wednesday") return new Date("2026-12-09").getTime();

    return new Date(`${date}, 2026`).getTime();
  };

  const difference = getDate(a.date) - getDate(b.date);

  return sortOrder === "Soonest" ? difference : -difference;
});

const handleAskAI = () => {
  const question = aiQuestion
  .toLowerCase()
  .trim()
  .replace(/[’‘]/g, "'");

  if (!question) {
  setAiResults([]);
  setAiAnswer("Tell me what you would like to learn!");
  return;
}

  const categoryIntents = [
  {
    category: "Languages",
    words: ["french", "english", "spanish", "language", "speaking", "speak", "conversation", "vocabulary", "practice"],
  },
  {
    category: "Arts & Design",
    words: ["art", "design", "creative", "creativity", "drawing", "photography", "painting", "typography", "poster"],
  },
  {
    category: "Technology",
    words: ["technology", "tech", "digital", "programming", "coding", "computer"],
  },
  {
    category: "Culture",
    words: ["culture", "history", "museum", "exhibition"],
  },
];

const matchedCategories = categoryIntents
  .filter((intent) =>
    intent.words.some((word) => question.includes(word))
  )
  .map((intent) => intent.category);

const wantsFree =
  question.includes("free") ||
  question.includes("no cost") ||
  question.includes("without paying") ||
  question.includes("don't want to spend") ||
  question.includes("do not want to spend");

  const wantsBeginner =
  question.includes("beginner") ||
  question.includes("starting from zero") ||
  question.includes("start from scratch") ||
  question.includes("new to this") ||
  question.includes("introductory") ||
  question.includes("basic level");

const matchingActivities = allActivities.filter((activity) => {
  const matchesCategory =
    matchedCategories.length === 0 ||
    matchedCategories.includes(activity.category);

  const matchesBudget =
  !wantsFree || activity.price.toLowerCase().includes("free");

const matchesBeginner =
  !wantsBeginner ||
  activity.title.toLowerCase().includes("introduction") ||
  activity.description.toLowerCase().includes("introductory") ||
  activity.description.toLowerCase().includes("beginner") ||
  activity.description.toLowerCase().includes("basic");

return matchesCategory && matchesBudget && matchesBeginner;
});

setAiResults(matchingActivities);

  if (matchingActivities.length > 0) {
    setAiAnswer(
      `I found ${matchingActivities.length} learning opportunities that might interest you: ${matchingActivities
        .map((activity) => `${activity.title} at ${activity.place} (${activity.price})`)
        .join(" • ")}`
    );
  } else {
    setAiResults([]);
    setAiAnswer(
      "I couldn't find an exact match in our current activities. Try searching for languages, arts, design, technology or culture!"
    );
  }
};
  return (
    <main className="min-h-screen bg-[#F5F0E7] text-[#252720]">
      {/* NAVIGATION */}
      <header className="border-b border-[#252720]/10">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-12">
          <a href="#" className="text-xl font-black tracking-tight">
            TROYES<span className="text-[#397C83]">.</span>
            <br />
            <span className="text-xs font-medium tracking-[0.25em]">
              APPREND
            </span>
          </a>

          <div className="hidden items-center gap-8 text-sm md:flex">
            <a href="#discover" className="hover:text-[#397C83]">
              {t.discover}
            </a>
            <a href="#places" className="hover:text-[#397C83]">
              {t.explore}
            </a>
            <a href="#ask-ai" className="hover:text-[#397C83]">
              {t.askAI}
            </a>
            <a href="#learn-together" className="hover:text-[#397C83]">
  {t.learnTogether}
</a>
          </div>
<a
  href="/profile"
  className="hover:text-[#397C83]"
>
  {t.myProfile}
</a>
<select
  value={language}
  onChange={(e) => {
  setLanguage(e.target.value);
  localStorage.setItem("troyes-language", e.target.value);
}}
  className="rounded-full border border-[#252720]/15 bg-transparent px-3 py-2 text-sm outline-none"
>
  <option value="English">🇬🇧 EN</option>
  <option value="Español">🇪🇸 ES</option>
  <option value="Français">🇫🇷 FR</option>
</select>
          <a
            href="#publish"
            className="rounded-full bg-[#252720] px-5 py-3 text-sm text-white transition hover:bg-[#397C83]"
          >
            {t.publish} ↗
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2 lg:px-12 lg:py-28">
        <div className="flex flex-col justify-center">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#397C83]">
            {t.heroLabel}
          </p>

          <h1 className="max-w-2xl text-6xl font-semibold leading-[0.98] tracking-[-0.06em] md:text-8xl">
            {t.heroTitle}
            <br />
             <span className="font-serif italic text-[#397C83]">
            {t.heroTitleEnd}
             </span>
          </h1>

          <p className="mt-8 max-w-md text-lg leading-8 text-[#66675E]">
            {t.heroDescription}
          </p>

          <a
            href="#discover"
            className="mt-9 w-fit rounded-full bg-[#397C83] px-7 py-4 text-sm font-medium text-white transition hover:bg-[#914832]"
          >
            {t.heroButton} ↗
          </a>

          <p className="mt-12 text-xs uppercase tracking-[0.2em] text-[#88887E]">
            {t.heroSlogan}
          </p>
        </div>

        <div className="relative flex min-h-[390px] items-center justify-center overflow-hidden rounded-[2rem] bg-[#E8E5DB] p-8">
          <div className="absolute left-8 top-8 text-xs uppercase tracking-[0.2em] text-[#77766C]">
            Troyes, France
          </div>

          <div className="relative flex h-64 w-64 rotate-[-8deg] items-center justify-center rounded-full border border-[#397C83]/40">
            <div className="absolute h-52 w-52 rounded-full border border-[#397C83]/40" />
            <div className="absolute h-40 w-40 rounded-full border border-[#397C83]/40" />
            <div className="flex h-32 w-32 items-center justify-center rounded-full bg-[#397C83] text-5xl text-white shadow-xl">
              ✳
            </div>
          </div>

          <div className="absolute bottom-8 right-8 max-w-[190px] rounded-2xl bg-[#F5F0E7] p-4 shadow-lg">
            <p className="text-xs text-[#88887E]">{t.worldKnowledge}</p>
            <p className="mt-1 text-lg font-semibold">{t.rightAround}</p>
          </div>
        </div>
      </section>

      {/* DISCOVER */}
      <section
        id="discover"
        className="scroll-mt-8 bg-[#E7DED1] px-6 py-20 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#397C83]">
                {t.discoverLabel}
              </p>
              <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
                {t.discoverTitle}
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-6 text-[#73746A]">
              {t.discoverDescription}
            </p>
          </div>

          {/* SEARCH */}
          <div className="mb-7 flex flex-col gap-3 rounded-2xl bg-white p-3 shadow-sm sm:flex-row">
            <span className="flex items-center pl-3 text-xl">⌕</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
             placeholder={t.searchPlaceholder}
              className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm outline-none"
            />
            <button
              onClick={() => setSearch("")}
              className="rounded-xl bg-[#252720] px-7 py-3 text-sm text-white hover:bg-[#397C83]"
            >
              {search ? t.clearSearch : t.explore} 
            </button>
          </div>

          {/* CATEGORIES */}
          <div className="mb-10 flex flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`rounded-full border px-5 py-2.5 text-xs transition ${
                  category === item
                    ? "border-[#252720] bg-[#252720] text-white"
                    : "border-[#252720]/20 bg-transparent hover:border-[#397C83]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

{/* PRICE FILTER */}
<div className="mb-8 flex flex-wrap items-center gap-2">
  <span className="mr-2 text-sm font-medium text-[#77776E]">
  {t.price}
</span>

  {["All", "Free", "Paid"].map((item) => (
    <button
      key={item === "All" ? t.all : item === "Free" ? t.free : t.paid}
      onClick={() => setPriceFilter(item)}
      className={`rounded-full px-4 py-2 text-sm font-medium transition ${
        priceFilter === item
          ? "bg-[#252720] text-white"
          : "border border-[#252720]/15 hover:bg-[#E8E9DC]"
      }`}
    >
      {item}
    </button>
  ))}
</div> 
{/* SORT ACTIVITIES */}
<div className="mb-8 flex flex-wrap items-center gap-3">
  <label className="text-sm font-medium text-[#77776E]">
    {t.sortBy}
  </label>

  <select
    value={sortOrder}
    onChange={(e) => setSortOrder(e.target.value)}
    className="rounded-full border border-[#252720]/15 bg-white px-4 py-2 text-sm outline-none"
  >
    <option value="Soonest">{t.soonest}</option>
<option value="Latest">{t.latest}</option> 
  </select>
</div>
          {/* ACTIVITY CARDS */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {sortedActivities.map((activity) => (
              <article
                key={activity.title}
                onClick={() => setSelectedActivity(activity)}
                className="overflow-hidden rounded-2xl bg-white transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div
                  className={`flex h-36 items-center justify-center ${activity.color}`}
                >
                  <span className="text-5xl text-[#55564E]">✳</span>
                </div>

                <div className="p-5">
                  <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#397C83]">
                    {activity.category}
                  </p>
                  <h3 className="min-h-14 text-lg font-semibold leading-6">
                    {activity.title}
                  </h3>
                  <p className="mt-3 text-xs text-[#77776E]">
                    {activity.place}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-[#252720]/10 pt-4 text-xs">
                    <span>{activity.date}</span>
                    <span className="font-semibold">{activity.price}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredActivities.length === 0 && (
            <div className="rounded-2xl bg-white p-10 text-center">
              <p className="text-lg font-semibold">{t.noActivities}</p>
              <p className="mt-2 text-sm text-[#77776E]">
                {t.noActivitiesDescription}
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                  setPriceFilter("All");
                }}
                className="mt-5 text-sm font-semibold text-[#397C83]"
              >
                {t.resetFilters}
              </button>
            </div>
          )}

          <p className="mt-6 text-xs text-[#88887E]">
            {t.demoNotice}
          </p>
        </div>
      </section>
            {selectedActivity && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/50 p-4">
          <div className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-[#F5F0E7] p-8 shadow-2xl">
            <button
              onClick={closeActivity}
              className="absolute right-6 top-6 text-sm font-semibold text-[#77776E] hover:text-black"
            >
              ✕ Close
            </button>

            <p className="mb-3 mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-[#397C83]">
              {selectedActivity.category}
            </p>

            <h2 className="text-3xl font-semibold">
              {selectedActivity.title}
            </h2>

            <p className="mt-4 text-sm leading-6 text-[#55564E]">
              {selectedActivity.description}
            </p>

            <div className="mt-8 space-y-4 border-t border-[#252720]/10 pt-6 text-sm">
              <p><strong>Date:</strong> {selectedActivity.date}</p>
              <p><strong>Time:</strong> {selectedActivity.time}</p>
              <p><strong>Location:</strong> {selectedActivity.place}</p>
              <p><strong>Price:</strong> {selectedActivity.price}</p>
              <p><strong>Organizer:</strong> {selectedActivity.organizer}</p>
              <p><strong>Registration:</strong> {selectedActivity.registration}</p>

{selectedActivity.registration === "Registration required" ? (
  <button
    onClick={() => setShowRegistration(true)}
    className="mt-4 w-full rounded-full bg-[#397C83] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#984A34]"
  >
    Register now ↗
  </button>
) : (
  <p className="mt-4 rounded-xl bg-[#E8E9DC] p-4 text-sm text-[#55564E]">
    No registration needed — you're welcome to join!
  </p>
)}
{showRegistration && (
  <form
    onSubmit={(event) => {
      event.preventDefault();
      setRegistrationSubmitted(true);
    }}
    className="mt-8 border-t border-[#252720]/10 pt-6"
  >
    <h3 className="text-xl font-semibold">Register for this activity</h3>

    <p className="mt-2 text-sm text-[#77776E]">
      Fill in your details to request a place.
    </p>

    <label className="mt-5 block text-sm font-medium">
      Full name
    </label>
    <input
      type="text"
      required
      value={registrationName}
      onChange={(event) => setRegistrationName(event.target.value)}
      placeholder="Your full name"
      className="mt-2 w-full rounded-xl border border-[#252720]/15 bg-white p-3 text-sm outline-none focus:border-[#397C83]"
    />

    <label className="mt-4 block text-sm font-medium">
      Email address
    </label>
    <input
      type="email"
      required
      value={registrationEmail}
      onChange={(event) => setRegistrationEmail(event.target.value)}
      placeholder="you@example.com"
      className="mt-2 w-full rounded-xl border border-[#252720]/15 bg-white p-3 text-sm outline-none focus:border-[#397C83]"
    />

    <button
      type="submit"
      className="mt-6 w-full rounded-full bg-[#397C83] px-6 py-3 text-sm font-semibold text-white hover:bg-[#984A34]"
    >
      Submit registration ↗
    </button>

    {registrationSubmitted && (
      <p className="mt-4 rounded-xl bg-[#E8E9DC] p-4 text-sm text-[#55564E]">
        Thank you, {registrationName}! Your registration request has been received.
      </p>
    )}
  </form>
)}
            </div>

            <button
              onClick={closeActivity}
              className="mt-8 w-full rounded-full bg-[#397C83] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#984A34]"
            >
              Close details
            </button>
          </div>
        </div>
      )}

      {/* PLACES */}
      <section
        id="places"
        className="scroll-mt-8 mx-auto max-w-7xl px-6 py-24 lg:px-12"
      >
        <div className="mb-12">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#397C83]">
            Beyond activities
          </p>
          <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
            Places to discover.
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-7 text-[#77776E]">
            Learning happens everywhere. Find the institutions, spaces and
            cultural places that make Troyes a city of knowledge.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {places.map((place) => (
            <article
              key={place.name}
              className="rounded-2xl border border-[#252720]/15 p-7 transition hover:border-[#397C83]"
            >
              <div className="mb-10 text-4xl text-[#397C83]">
                {place.icon}
              </div>
              <h3 className="text-xl font-semibold">{place.name}</h3>
              <p className="mt-2 text-sm text-[#77776E]">{place.type}</p>
            </article>
          ))}
        </div>

        <ExploreMap />
      
      </section>

      {/* AI */}
<section
  id="ask-ai"
  className="scroll-mt-8 bg-[#FAA9CD] px-6 py-24 text-[#34352E] lg:px-12"
>
  <div className="mx-auto max-w-7xl">
    <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[#397C83]">
      {t.aiLabel}
    </p>

    <h2 className="max-w-2xl text-5xl font-semibold tracking-tight md:text-7xl">
      {t.aiTitle}
    </h2>

    <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#34352E]/75">
      {t.aiDescription}
    </p>

    <div className="mt-9 flex max-w-2xl flex-col gap-3 rounded-2xl bg-white p-3 sm:flex-row">
      <input
        value={aiQuestion}
        onChange={(event) => setAiQuestion(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") handleAskAI();
        }}
        placeholder={t.aiPlaceholder}
        className="min-w-0 flex-1 px-4 py-3 text-sm text-[#252720] outline-none"
      />

      <button
        onClick={handleAskAI}
        className="rounded-xl bg-[#397C83] px-6 py-3 text-sm text-white transition hover:bg-[#984832]"
      >
        {t.aiButton} ✳
      </button>
    </div>

    {aiAnswer && (
      <div className="mt-6 max-w-2xl rounded-2xl border border-white/15 bg-white/10 p-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#D99B7E]">
          {t.aiAssistant} 
        </p>

        <p className="text-sm leading-7 text-white/80">
          {aiAnswer}
        </p>
      </div>
    )}

{aiResults.length > 0 && (
  <div className="mt-8 grid gap-4 md:grid-cols-2">
    {aiResults.map((activity, index) => (
      <div
        key={`${activity.title}-${index}`}
        className="rounded-2xl bg-[#F5F0E7] p-6 text-[#252720]"
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-[#397C83]">
          {activity.category}
        </p>

        <h3 className="mt-3 text-xl font-semibold">
          {activity.title}
        </h3>

        <p className="mt-3 text-sm text-[#77776E]">
          {activity.description}
        </p>

        <div className="mt-5 border-t border-[#252720]/10 pt-4 text-sm">
          <p>📍 {activity.place}</p>
          <p className="mt-2">📅 {activity.date}</p>
          <p className="mt-2">€ {activity.price}</p>
        </div>
      </div>
    ))}
  </div>
)}
    <p className="mt-3 text-xs text-white/40">
      {t.aiDisclaimer}
    </p>
  </div>
</section>

{/* LEARN TOGETHER */}
<section
  id="learn-together"
  className="bg-[#E7DED1] px-6 py-20 lg:px-12"
>
  <div className="mx-auto max-w-7xl">
    <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#397C83]">
          {t.communityLabel}
        </p>

        <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
          {t.communityTitle}
        </h2>

        <p className="mt-4 max-w-xl text-sm leading-6 text-[#77776E]">
          {t.communityDescription}
        </p>
      </div>

      <button
        onClick={() => setShowLearningForm(!showLearningForm)}
        className="rounded-full bg-[#252720] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#397C83]"
      >
        {t.createPost}
      </button>
          </div>
  
    {showLearningForm && (
      <div className="mb-12 rounded-3xl bg-white p-8 shadow-sm">
        <h3 className="text-2xl font-semibold">
          {t.createLearningPost}
        </h3>

        <p className="mt-2 text-sm text-[#77776E]">
          {t.createPostDescription}
        </p>

        <form
          onSubmit={(event) => {
            event.preventDefault();

            const newPost = {
              type: learningType,
              title: learningTitle,
              category: learningCategory,
              level: learningLevel,
              mode: learningMode,
              price: learningPrice,
              availability: learningAvailability,
              description: learningDescription,
              author: learningAuthor,
              replies: [],
            };

            setLearningPosts((previous) => [...previous, newPost]);
            setShowLearningForm(false);
            setLearningTitle("");
            setLearningAvailability("");
            setLearningDescription("");
            setLearningAuthor("");
          }}
          className="mt-8 grid gap-5 md:grid-cols-2"
        >
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium">
              {t.whatToDo}
            </label>
            <select
              value={learningType}
              onChange={(event) => setLearningType(event.target.value)}
              className="w-full rounded-xl border border-[#252720]/15 bg-[#F5F0E7] p-3 text-sm"
            >
              {learningTypes.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium">
              {t.titleLabel}
            </label>
            <input
              required
              value={learningTitle}
              onChange={(event) => setLearningTitle(event.target.value)}
              placeholder="e.g. Looking for a French tutor"
              className="w-full rounded-xl border border-[#252720]/15 bg-[#F5F0E7] p-3 text-sm"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              {t.categoryLabel}
            </label>
            <select
              value={learningCategory}
              onChange={(event) => setLearningCategory(event.target.value)}
              className="w-full rounded-xl border border-[#252720]/15 bg-[#F5F0E7] p-3 text-sm"
            >
              {learningCategories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              {t.levelLabel}
            </label>
            <select
              value={learningLevel}
              onChange={(event) => setLearningLevel(event.target.value)}
              className="w-full rounded-xl border border-[#252720]/15 bg-[#F5F0E7] p-3 text-sm"
            >
              {learningLevels.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              {t.learningFormat}
            </label>
            <select
              value={learningMode}
              onChange={(event) => setLearningMode(event.target.value)}
              className="w-full rounded-xl border border-[#252720]/15 bg-[#F5F0E7] p-3 text-sm"
            >
              <option>In person</option>
              <option>Online</option>
              <option>Both</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              {t.budget}
            </label>
            <select
              value={learningPrice}
              onChange={(event) => setLearningPrice(event.target.value)}
              className="w-full rounded-xl border border-[#252720]/15 bg-[#F5F0E7] p-3 text-sm"
            >
              <option>Free</option>
              <option>Paid</option>
              <option>Exchange</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              {t.availability}
            </label>
            <input
              required
              value={learningAvailability}
              onChange={(event) => setLearningAvailability(event.target.value)}
              placeholder="e.g. Weekends, afternoons..."
              className="w-full rounded-xl border border-[#252720]/15 bg-[#F5F0E7] p-3 text-sm"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              {t.yourName}
            </label>
            <input
              required
              value={learningAuthor}
              onChange={(event) => setLearningAuthor(event.target.value)}
              placeholder={t.yourName}
              className="w-full rounded-xl border border-[#252720]/15 bg-[#F5F0E7] p-3 text-sm"
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium">
              {t.descriptionLabel}
            </label>
            <textarea
              required
              value={learningDescription}
              onChange={(event) => setLearningDescription(event.target.value)}
              placeholder="Tell us more about what you are looking for or offering..."
              rows={4}
              className="w-full rounded-xl border border-[#252720]/15 bg-[#F5F0E7] p-3 text-sm"
            />
          </div>

          <div className="flex flex-wrap gap-3 md:col-span-2">
            <button
              type="submit"
              className="rounded-full bg-[#397C83] px-7 py-3 text-sm font-semibold text-white hover:bg-[#984A34]"
            >
              {t.publishPost} ↗
            </button>

            <button
              type="button"
              onClick={() => setShowLearningForm(false)}
              className="rounded-full border border-[#252720]/20 px-7 py-3 text-sm font-semibold"
            >
              {t.cancel}
            </button>
          </div>
        </form>
      </div>
    )}
{learningPosts.length > 0 && (
  <div className="mt-12">
    <h3 className="mb-6 text-2xl font-semibold">
      {t.communityBoard}
    </h3>

    <div className="grid gap-5 md:grid-cols-2">
      {learningPosts.map((post, index) => (
        <article
          key={`${post.title}-${index}`}
          className="rounded-2xl bg-white p-6 shadow-sm"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#397C83]">
            {post.type}
          </p>

          <h3 className="text-xl font-semibold">
            {post.title}
          </h3>

          <p className="mt-2 text-sm text-[#77776E]">
            {post.category} · {post.level}
          </p>

          <p className="mt-4 text-sm leading-6 text-[#55564E]">
            {post.description}
          </p>

<div className="mt-6 border-t border-[#252720]/10 pt-5">
  <h4 className="mb-3 text-sm font-semibold">
    {t.communityReplies}
  </h4>

  <form
    onSubmit={(event) => {
      event.preventDefault();

      if (!replyAuthor.trim() || !replyMessage.trim()) return;

      setLearningPosts((previous) =>
        previous.map((item, i) =>
          i === index
            ? {
                ...item,
                replies: [
                  ...item.replies,
                  {
                    author: replyAuthor,
                    message: replyMessage,
                  },
                ],
              }
            : item
        )
      );

      setReplyAuthor("");
      setReplyMessage("");
    }}
    className="space-y-3"
  >
    <input
      value={replyAuthor}
      onChange={(event) => setReplyAuthor(event.target.value)}
      placeholder="Your name"
      className="w-full rounded-xl border border-[#252720]/15 px-4 py-3 text-sm outline-none"
    />

    <textarea
      value={replyMessage}
      onChange={(event) => setReplyMessage(event.target.value)}
      placeholder={t.writeReply}
      className="w-full rounded-xl border border-[#252720]/15 px-4 py-3 text-sm outline-none"
      rows={2}
    />

    <button
      type="submit"
      className="rounded-full bg-[#252720] px-5 py-2 text-sm font-semibold text-white hover:bg-[#397C83]"
    >
      {t.postReply}
    </button>
  </form>

  <div className="mt-4 space-y-3">
    {(post.replies ?? []).map((reply, replyIndex) => (
      <div key={replyIndex} className="rounded-xl bg-[#F5F0E7] p-4">
        <p className="text-sm font-semibold">{reply.author}</p>
        <p className="mt-1 text-sm text-[#55564E]">
          {reply.message}
        </p>
      </div>
    ))}
  </div>
</div>

          <div className="mt-5 space-y-2 border-t border-[#252720]/10 pt-4 text-xs text-[#77776E]">
            <p><strong>{t.postedBy}</strong> {post.author}</p>
            <p><strong>{t.format}</strong> {post.mode}</p>
            <p><strong>{t.budget}:</strong> {post.price}</p>
            <p><strong>{t.availability}:</strong> {post.availability}</p>
          </div>
        </article>
      ))}
    </div>
  </div>
)}
  </div>
</section>


      {/* PUBLISH */}
<section
  id="publish"
  className="scroll-mt-8 px-6 py-24 lg:px-12"
>
  <div className="mx-auto max-w-7xl">
    <div className="rounded-3xl border border-[#252720]/15 p-8 md:p-14">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#397C83]">
        {t.orgLabel}
      </p>

      <h2 className="max-w-xl text-4xl font-semibold tracking-tight">
        {t.orgTitle}
      </h2>

      <p className="mt-4 max-w-lg text-sm leading-7 text-[#77776E]">
        {t.orgDescription}
      </p>

      <button
        onClick={() => setShowPublishForm(!showPublishForm)}
        className="mt-8 rounded-full bg-[#252720] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#397C83]"
      >
        {showPublishForm ? t.closeForm : `${t.publish} ↗`}
      </button>

      {showPublishForm && (
        <div className="mt-10 max-w-2xl border-t border-[#252720]/10 pt-8">
          <h3 className="text-2xl font-semibold">
            {t.createActivity}
          </h3>

          <p className="mt-2 text-sm text-[#77776E]">
            {t.shareOpportunity}
          </p>
          <form
  onSubmit={(event) => {
    event.preventDefault();

    const newActivity = {
      title: newTitle,
      category: newCategory,
      place: newPlace,
      date: newDate,
      time: newTime,
      price: newPrice,
      description: newDescription,
      organizer: newOrganizer,
      registration: newRegistration,
      color: "bg-[#E8E9DC]",
    };

    if (editingIndex !== null) {
  setPublishedActivities((previous) =>
    previous.map((activity, index) =>
      index === editingIndex ? newActivity : activity
    )
  );
} else {
  setPublishedActivities((previous) => [...previous, newActivity]);
}

    setNewTitle("");
    setNewPlace("");
    setNewDate("");
    setNewTime("");
    setNewPrice("Free");
    setNewDescription("");
    setNewOrganizer("");
    setNewCategory("Arts & Design");
    setNewRegistration("No registration required");
    setShowPublishForm(false);
    setEditingIndex(null);
    setSearch("");
    setCategory("All");
  }}
  className="mt-8 space-y-5"
>
  <div>
    <label className="text-sm font-medium">{t.activityTitle}</label>
    <input
      required
      value={newTitle}
      onChange={(event) => setNewTitle(event.target.value)}
      placeholder={t.activityPlaceholder}
      className="mt-2 w-full rounded-xl border border-[#252720]/15 bg-white p-3 text-sm"
    />
  </div>

  <div>
    <label className="text-sm font-medium">{t.categoryLabel}</label>
    <select
      value={newCategory}
      onChange={(event) => setNewCategory(event.target.value)}
      className="mt-2 w-full rounded-xl border border-[#252720]/15 bg-white p-3 text-sm"
    >
      <option>Arts & Design</option>
      <option>Languages</option>
      <option>Technology</option>
      <option>Culture</option>
    </select>
  </div>

  <div>
    <label className="text-sm font-medium">{t.location}</label>
    <input
      required
      value={newPlace}
      onChange={(event) => setNewPlace(event.target.value)}
      placeholder={t.locationPlaceholder}
      className="mt-2 w-full rounded-xl border border-[#252720]/15 bg-white p-3 text-sm"
    />
  </div>

  <div className="grid gap-5 md:grid-cols-2">
    <div>
      <label className="text-sm font-medium">{t.date}</label>
      <input
        required
        type="date"
        value={newDate}
        onChange={(event) => setNewDate(event.target.value)}
        className="mt-2 w-full rounded-xl border border-[#252720]/15 bg-white p-3 text-sm"
      />
    </div>

    <div>
      <label className="text-sm font-medium">{t.time}</label>
      <input
        required
        type="time"
        value={newTime}
        onChange={(event) => setNewTime(event.target.value)}
        className="mt-2 w-full rounded-xl border border-[#252720]/15 bg-white p-3 text-sm"
      />
    </div>
  </div>

  <div>
    <label className="text-sm font-medium">{t.price}</label>
    <input
      required
      value={newPrice}
      onChange={(event) => setNewPrice(event.target.value)}
      placeholder={t.pricePlaceholder}
      className="mt-2 w-full rounded-xl border border-[#252720]/15 bg-white p-3 text-sm"
    />
  </div>

  <div>
    <label className="text-sm font-medium">{t.descriptionLabel}</label>
    <textarea
      required
      value={newDescription}
      onChange={(event) => setNewDescription(event.target.value)}
      placeholder={t.descriptionPlaceholder}
      rows={4}
      className="mt-2 w-full rounded-xl border border-[#252720]/15 bg-white p-3 text-sm"
    />
  </div>

  <div>
    <label className="text-sm font-medium">{t.organization}</label>
    <input
      required
      value={newOrganizer}
      onChange={(event) => setNewOrganizer(event.target.value)}
      placeholder={t.organizationPlaceholder}
      className="mt-2 w-full rounded-xl border border-[#252720]/15 bg-white p-3 text-sm"
    />
  </div>

  <div>
    <label className="text-sm font-medium">{t.registration}</label>
    <select
      value={newRegistration}
      onChange={(event) => setNewRegistration(event.target.value)}
      className="mt-2 w-full rounded-xl border border-[#252720]/15 bg-white p-3 text-sm"
    >
      <option value="No registration required">{t.noRegistration}</option>
<option value="Registration required">{t.registrationRequired}</option>
    </select>
  </div>

  <button
    type="submit"
    className="w-full rounded-full bg-[#397C83] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#984A34]"
  >
    {t.publishActivity} ↗
  </button>
</form>
        </div>
      )}
            <div className="mt-12 border-t border-[#252720]/10 pt-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#397C83]">
              {t.dashboard}
            </p>
            <h3 className="mt-2 text-2xl font-semibold">
              {t.myActivities}
            </h3>
          </div>

          <span className="rounded-full bg-[#E8E9DC] px-4 py-2 text-sm font-semibold">
            {publishedActivities.length} {t.published}
          </span>
        </div>

        {publishedActivities.length === 0 ? (
          <p className="rounded-2xl bg-white p-6 text-sm text-[#77776E]">
            {t.emptyActivities}
          </p>
        ) : (
          <div className="space-y-4">
            {publishedActivities.map((activity, index) => (
              <div
                key={`${activity.title}-${index}`}
                className="flex flex-col justify-between gap-4 rounded-2xl bg-white p-5 md:flex-row md:items-center"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#397C83]">
                    {activity.category}
                  </p>

                  <h4 className="mt-2 text-lg font-semibold">
                    {activity.title}
                  </h4>

                  <p className="mt-2 text-sm text-[#77776E]">
                    {activity.place} · {activity.date}
                  </p>
                </div>

                                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditingIndex(index);
                      setNewTitle(activity.title);
                      setNewCategory(activity.category);
                      setNewPlace(activity.place);
                      setNewDate(activity.date);
                      setNewTime(activity.time);
                      setNewPrice(activity.price);
                      setNewDescription(activity.description);
                      setNewOrganizer(activity.organizer);
                      setNewRegistration(activity.registration);
                      setShowPublishForm(true);
                    }}
                    className="rounded-full border border-[#252720]/15 px-5 py-2 text-sm font-semibold transition hover:bg-[#E8E9DC]"
                  >
                    {t.edit}
                  </button>

                  <button
                    onClick={() =>
                      setPublishedActivities((previous) =>
                        previous.filter((_, i) => i !== index)
                      )
                    }
                    className="rounded-full border border-red-200 px-5 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                  >
                    {t.delete}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  </div>
</section>

      {/* FOOTER */}
      <footer className="border-t border-[#252720]/10 px-6 py-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-xs text-[#77776E] sm:flex-row">
          <p className="font-bold tracking-widest text-[#252720]">
            TROYES APPREND.
          </p>
          <p>Your city has more to teach.</p>
          <p>Made for curious minds · Troyes, France</p>
        </div>
      </footer>
    </main>
  );
}
