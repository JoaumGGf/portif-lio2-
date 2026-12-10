
function Habilidades() {
  const habilidades = [
    {
      nome: "HTML",
      descricao: "Estruturação de páginas web.",
    },
    {
      nome: "CSS",
      descricao: "Estilização e responsividade.",
    },
    {
      nome: "JavaScript",
      descricao: "Lógica e interatividade.",
    },
    {
      nome: "Python",
      descricao: "Lógica de programação e automação.",
    },
    {
      nome: "React",
      descricao: "Desenvolvimento de interfaces.",
    },
    {
      nome: "Tailwind CSS",
      descricao: "Estilização com classes utilitárias.",
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="mb-4 text-3xl font-bold text-slate-900">
        Minhas habilidades
      </h1>

      <p className="mb-10 text-gray-600">
        Tecnologias e ferramentas que venho estudando
        e utilizando nos meus projetos.
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {habilidades.map((habilidade) => (
          <div
            key={habilidade.nome}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-md"
          >
            <h2 className="mb-2 text-xl font-bold text-blue-600">
              {habilidade.nome}
            </h2>

            <p className="text-gray-600">
              {habilidade.descricao}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Habilidades;
