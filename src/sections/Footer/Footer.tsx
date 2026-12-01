import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { useReducedMotion } from "motion/react";
import { navigation, profile } from "../../config/profile";
import { copy } from "../../config/pt-BR";
import { ProfileMark } from "../../components/ui/ProfileMark";

export function Footer() {
  const reduce = useReducedMotion();
  const contacts = [
    { label: "GitHub", href: profile.github },
    { label: "LinkedIn", href: profile.linkedin },
    { label: "Instagram", href: profile.instagram },
    { label: "E-mail", href: profile.email && `mailto:${profile.email}` },
  ].filter((contact): contact is { label: string; href: string } =>
    Boolean(contact.href),
  );

  function backToTop() {
    document
      .querySelector<HTMLElement>("#conteudo")
      ?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reduce ? "instant" : "smooth" });
  }

  return (
    <footer className="footer shell" id="contato">
      <div className="footer-main">
        <div>
          <p className="technical-label">{profile.location}</p>
          <h2>{copy.contact}</h2>
          <div className="footer-contacts">
            {contacts.map(({ label, href }) => (
              <a key={label} href={href} className="text-link">
                {label}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
        <ProfileMark />
      </div>
      <div className="footer-details">
        <small>© 2026 {profile.name}</small>
        <nav aria-label="Navegação no rodapé">
          {navigation.map(({ path, label }) => (
            <Link key={path} to={path}>
              {label}
            </Link>
          ))}
        </nav>
        <button onClick={backToTop} className="text-link">
          Voltar ao topo <ArrowUp size={16} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
