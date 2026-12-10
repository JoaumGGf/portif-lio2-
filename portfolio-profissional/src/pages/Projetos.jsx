
import ProjectCard from "../components/ProjectCard";

function Projetos() {
  const projetos = [
    {
      title: "Portfólio Pessoal",
      description:
        "Aplicação desenvolvida para apresentar minhas habilidades, projetos e trajetória profissional.",
      technologies: "React, Tailwind CSS e JavaScript",
      link: "https://github.com/JoaumGGf",
    },
    {
      title: "Projetos em Python",
      description:
        "Exercícios e aplicações desenvolvidos durante meus estudos de programação.",
      technologies: "Python",
      link: "https://github.com/JoaumGGf",
    },
    {
      title: "Projetos Web",
      description:
        "Projetos práticos envolvendo estruturação, estilização e interatividade de páginas web.",
      technologies: "HTML, CSS e JavaScript",
      link: "https://github.com/JoaumGGf",
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="mb-4 text-3xl font-bold text-slate-900">
        Meus projetos
      </h1>

      <p className="mb-10 text-gray-600">
        Alguns projetos e atividades desenvolvidos
        durante minha jornada de aprendizado.
      </p>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projetos.map((projeto, index) => (
          <ProjectCard
            key={index}
            title={projeto.title}
            description={projeto.description}
            technologies={projeto.technologies}
            link={projeto.link}
          />
        ))}
      </div>
    </section>
  );
}

export default Projetos;
