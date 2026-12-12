"use client";

import { useEffect, useState } from "react";

const profileTranslations = {
  English: {
    back: "← Back to TROYES APPREND",
    label: "PERSONAL SPACE",
    title: "My Profile.",
    description: "Your learning journey, all in one place.",
    loading: "Loading profile...",
    name: "Your name",
    location: "Location",
    bio: "About me",
    bioPlaceholder: "Tell us a little about yourself...",
    interests: "What I want to learn",
    interestsPlaceholder: "Languages, architecture, photography...",
    skills: "What I can teach",
    skillsPlaceholder: "What can you share with others?",
    save: "Save profile ↗",
    empty: "Not added yet.",
    edit: "Edit profile",
  },
  Español: {
    back: "← Volver a TROYES APPREND",
    label: "ESPACIO PERSONAL",
    title: "Mi perfil.",
    description: "Tu camino de aprendizaje, todo en un solo lugar.",
    loading: "Cargando perfil...",
    name: "Tu nombre",
    location: "Ubicación",
    bio: "Sobre mí",
    bioPlaceholder: "Cuéntanos un poco sobre ti...",
    interests: "Qué quiero aprender",
    interestsPlaceholder: "Idiomas, arquitectura, fotografía...",
    skills: "Qué puedo enseñar",
    skillsPlaceholder: "¿Qué conocimientos puedes compartir?",
    save: "Guardar perfil ↗",
    empty: "Aún no agregado.",
    edit: "Editar perfil",
  },
  Français: {
    back: "← Retour à TROYES APPREND",
    label: "ESPACE PERSONNEL",
    title: "Mon profil.",
    description: "Votre parcours d'apprentissage, au même endroit.",
    loading: "Chargement du profil...",
    name: "Votre nom",
    location: "Ville",
    bio: "À propos de moi",
    bioPlaceholder: "Parlez-nous un peu de vous...",
    interests: "Ce que je souhaite apprendre",
    interestsPlaceholder: "Langues, architecture, photographie...",
    skills: "Ce que je peux enseigner",
    skillsPlaceholder: "Que pouvez-vous partager avec les autres ?",
    save: "Enregistrer le profil ↗",
    empty: "Pas encore renseigné.",
    edit: "Modifier le profil",
  },
};

export default function ProfilePage() {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("Troyes, France");
  const [bio, setBio] = useState("");
  const [interests, setInterests] = useState("");
  const [skills, setSkills] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [isEditing, setIsEditing] = useState(true);
  const [language, setLanguage] = useState("English");
  const t = profileTranslations[language as keyof typeof profileTranslations];

  useEffect(() => {
        const savedLanguage = localStorage.getItem("troyes-language");

    if (
      savedLanguage === "English" ||
      savedLanguage === "Español" ||
      savedLanguage === "Français"
    ) {
      setLanguage(savedLanguage);
    }
    const savedProfile = localStorage.getItem("troyes-user-profile");

    if (savedProfile) {
      const profile = JSON.parse(savedProfile);

      setName(profile.name || "");
      setLocation(profile.location || "Troyes, France");
      setBio(profile.bio || "");
      setInterests(profile.interests || "");
      setSkills(profile.skills || "");

      setIsEditing(!profile.name);
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;

    localStorage.setItem(
      "troyes-user-profile",
      JSON.stringify({
        name,
        location,
        bio,
        interests,
        skills,
      })
    );
  }, [name, location, bio, interests, skills, loaded]);

  return (
    <main className="min-h-screen bg-[#F7F6F1] px-6 py-10 lg:px-12">
      <div className="mx-auto max-w-4xl">

        <a
          href="/"
          className="text-sm font-medium text-[#77776E] transition hover:text-[#B45D42]"
        >
          {t.back}
        </a>

        <div className="mb-10 mt-16">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#B45D42]">
            {t.label}
          </p>

          <h1 className="text-5xl font-semibold tracking-tight md:text-6xl">
            {t.title}
          </h1>

          <p className="mt-4 text-sm leading-7 text-[#77776E]">
            {t.description}
          </p>
        </div>

        {!loaded ? (
          <p className="text-sm text-[#77776E]">{t.loading}</p>
        ) : isEditing || !name ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setIsEditing(false);
            }}
            className="rounded-3xl border border-[#252720]/10 bg-white p-7 md:p-10"
          >
            <div className="grid gap-6">

              <div>
                <label className="mb-2 block text-sm font-medium">
                  {t.name}
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder={t.name}
                  className="w-full rounded-xl border border-[#252720]/15 px-4 py-3 text-sm outline-none focus:border-[#B45D42]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  {t.location}
                </label>
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full rounded-xl border border-[#252720]/15 px-4 py-3 text-sm outline-none focus:border-[#B45D42]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  {t.bio}
                </label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={3}
                  placeholder={t.bioPlaceholder}
                  className="w-full rounded-xl border border-[#252720]/15 px-4 py-3 text-sm outline-none focus:border-[#B45D42]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  {t.interests}
                </label>
                <textarea
                  value={interests}
                  onChange={(e) => setInterests(e.target.value)}
                  rows={2}
                  placeholder={t.interestsPlaceholder}
                  className="w-full rounded-xl border border-[#252720]/15 px-4 py-3 text-sm outline-none focus:border-[#B45D42]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  {t.skills}
                </label>
                <textarea
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  rows={2}
                  placeholder={t.skillsPlaceholder}
                  className="w-full rounded-xl border border-[#252720]/15 px-4 py-3 text-sm outline-none focus:border-[#B45D42]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#B45D42] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#984A34]"
              >
                {t.save} ↗
              </button>
            </div>
          </form>
        ) : (
          <div className="rounded-3xl border border-[#252720]/10 bg-white p-7 md:p-10">

            <div className="mb-8 flex items-center gap-5">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#EAE9E1]">
                <span className="text-3xl font-semibold text-[#B45D42]">
                  {name.charAt(0).toUpperCase()}
                </span>
              </div>

              <div>
                <h2 className="text-2xl font-semibold">{name}</h2>
                <p className="mt-1 text-sm text-[#77776E]">
                  {location}
                </p>
              </div>
            </div>

            <div className="space-y-7">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#B45D42]">
                  {t.bio}
                </p>
                <p className="text-sm leading-7 text-[#77776E]">
                  {bio || "Not added yet."}
                </p>
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#B45D42]">
                  {t.interests}
                </p>
                <p className="text-sm leading-7 text-[#77776E]">
                  {interests || "Not added yet."}
                </p>
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#B45D42]">
                  {t.skills}
                </p>
                <p className="text-sm leading-7 text-[#77776E]">
                  {t.empty}
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsEditing(true)}
              className="mt-8 rounded-full border border-[#252720]/15 px-6 py-3 text-sm font-semibold transition hover:bg-[#EAE9E1]"
            >
              {t.edit}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}