import { ArrowUpRight, FolderOpen, House, UserRound } from "lucide-react";
import { NavLink } from "react-router";
import { navigation, profile } from "../../config/profile";

const icons = [House, FolderOpen, UserRound];

export function Header() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <div className="masthead shell">
        <NavLink
          to="/"
          className="masthead-name"
          aria-label={`${profile.name}, início`}
        >
          <img src="/images/richard-mark.svg" alt="" width={24} height={24} />{" "}
          {profile.name}
        </NavLink>
        <span>{profile.location}</span>
      </div>
      <nav className="dock" aria-label="Navegação principal">
        {navigation.map((item, index) => {
          const Icon = icons[index]!;
          return (
            <NavLink key={item.path} to={item.path} end={item.path === "/"}>
              <Icon size={17} aria-hidden="true" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
        <a className="dock-contact" href="#contato">
          <ArrowUpRight size={18} aria-hidden="true" />
          <span>Contato</span>
        </a>
      </nav>
    </>
  );
}
