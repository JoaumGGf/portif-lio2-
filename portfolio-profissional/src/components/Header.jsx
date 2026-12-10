
import { NavLink } from "react-router-dom";

function Header() {
  const links = [
    { name: "Início", path: "/" },
    { name: "Sobre", path: "/sobre" },
    { name: "Habilidades", path: "/habilidades" },
    { name: "Projetos", path: "/projetos" },
    { name: "Contato", path: "/contato" },
  ];

  return (
    <header className="bg-slate-900 text-white shadow-lg">
      <nav className="container mx-auto flex flex-col items-center justify-between gap-4 px-6 py-5 md:flex-row">
        <h1 className="text-2xl font-bold">
          João Fernandes
        </h1>

        <div className="flex flex-wrap justify-center gap-5">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                isActive
                  ? "text-blue-400 font-bold"
                  : "text-gray-300 hover:text-white transition"
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}

export default Header;
