
import { Link } from "react-router-dom";

function Home() {
  const habilidades = [
    "HTML",
    "CSS",
    "JavaScript",
    "Python",
    "React",
    "Tailwind CSS",
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Apresentação */}
      <section className="mx-auto flex min-h-[80vh] max-w-6xl flex-col justify-center px-6 py-20">
        <p className="mb-4 font-semibold text-blue-600">
          Olá, seja bem-vindo ao meu portfólio!
        </p>

        <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
          Sou João Gabriel Guimarães Fernandes,
          <span className="text-blue-600">
            {" "}estudante de Engenharia de Software.
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
          Estou desenvolvendo minhas habilidades em programação
          e desenvolvimento web, buscando transformar ideias em
          soluções tecnológicas.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            to="/projetos"
            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Ver meus projetos
          </Link>

          <Link
            to="/contato"
            className="rounded-lg border border-slate-300 px-6 py-3 font-semibold transition hover:bg-slate-200"
          >
            Entre em contato
          </Link>
        </div>
      </section>

      {/* Habilidades */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold">
            Minhas habilidades
          </h2>

          <p className="mt-3 text-slate-600">
            Tecnologias que estudo e utilizo em meus projetos.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {habilidades.map((habilidade) => (
              <span
                key={habilidade}
                className="rounded-lg bg-blue-50 px-5 py-3 font-medium text-blue-700"
              >
                {habilidade}
              </span>
            ))}
          </div>

          <Link
            to="/habilidades"
            className="mt-8 inline-block font-semibold text-blue-600 hover:text-blue-800"
          >
            Conheça mais minhas habilidades →
          </Link>
        </div>
      </section>

      {/* Sobre */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl font-bold">Sobre mim</h2>

        <p className="mt-5 max-w-3xl leading-relaxed text-slate-600">
          Sou estudante de Engenharia de Software e tenho interesse
          em desenvolvimento web e tecnologia. Busco constantemente
          aprender novas ferramentas, desenvolver projetos práticos
          e evoluir profissionalmente.
        </p>

        <Link
          to="/sobre"
          className="mt-6 inline-block font-semibold text-blue-600 hover:text-blue-800"
        >
          Saiba mais sobre mim →
        </Link>
      </section>
    </div>
  );
}

export default Home;
