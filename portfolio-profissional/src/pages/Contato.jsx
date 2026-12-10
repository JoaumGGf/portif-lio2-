
function Contato() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="mb-6 text-3xl font-bold text-slate-900">
        Entre em contato
      </h1>

      <p className="mb-10 text-lg text-gray-600">
        Estou aberto a oportunidades de estágio,
        aprendizado e colaboração em projetos.
      </p>

      <div className="space-y-6">
        <div>
          <h2 className="font-bold text-slate-900">E-mail</h2>
          <a
            href="mailto:joaoga2543@gmail.com"
            className="text-blue-600 hover:underline"
          >
            joaoga2543@gmail.com
          </a>
        </div>

        <div>
          <h2 className="font-bold text-slate-900">GitHub</h2>
          <a
            href="https://github.com/JoaumGGf"
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 hover:underline"
          >
            github.com/JoaumGGf
          </a>
        </div>

        <div>
          <h2 className="font-bold text-slate-900">LinkedIn</h2>
          <a
            href="https://www.linkedin.com/in/jo%C3%A3o-gabriel-guimar%C3%A3es-fernandes-5a6b77416/"
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 hover:underline"
          >
            Meu perfil no LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contato;
