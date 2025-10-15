export function NoticiaCard({ tag, title, description, time }) {
  const tagStyles = {
    Destaque: "bg-yellow-100 text-yellow-800",
    Notícias: "bg-orange-100 text-orange-800",
    Jogadores: "bg-sky-100 text-sky-800",
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <span className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${tagStyles[tag] || 'bg-gray-100 text-gray-800'}`}>
        {tag}
      </span>
      <h3 className="mt-4 text-xl font-bold text-gray-900">{title}</h3>
      <p className="mt-2 text-gray-600">{description}</p>
      <p className="mt-4 text-sm text-gray-500">{time}</p>
    </div>
  );
}
