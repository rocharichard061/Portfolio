const env = import.meta.env;
export const profile = {
  name: "Richard Rocha",
  initials: "RR",
  location: "Toledo, Paraná, Brasil",
  education: "Engenharia de Software",
  github: "https://github.com/rocharichard061",
  linkedin: env.VITE_LINKEDIN_URL || undefined,
  instagram: env.VITE_INSTAGRAM_URL || undefined,
  email: env.VITE_EMAIL || undefined,
  photograph: env.VITE_PROFILE_IMAGE || undefined,
  siteUrl: env.VITE_SITE_URL || undefined,
};

export const navigation = [
  { path: "/", label: "Home" },
  { path: "/works", label: "Works" },
  { path: "/about", label: "About" },
] as const;
