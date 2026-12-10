
function ProjectCard({ title, description, technologies, link }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <h3 className="mb-3 text-xl font-bold text-slate-900">
        {title}
      </h3>

      <p className="mb-4 text-gray-600">
        {description}
      </p>

      <p className="mb-5 text-sm text-blue-600">
        {technologies}
      </p>

      <a
        href={link}
        target="_blank"
        rel="noreferrer"
        className="font-semibold text-blue-600 hover:underline"
      >
        Ver projeto →
      </a>
    </article>
  );
}

export default ProjectCard;
