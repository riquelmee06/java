import { NoticiaCard } from './NoticiaCard';
import { SectionTitle } from './SectionTitle';

export function NoticiasSection({ noticias }) {
  return (
    <section>
      <SectionTitle
        title="Últimas Notícias"
        subtitle="Fique por dentro de tudo que acontece"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {noticias.map((noticia) => (
          <NoticiaCard
            key={noticia.title}
            tag={noticia.tag}
            title={noticia.title}
            description={noticia.description}
            time={noticia.time}
          />
        ))}
      </div>
    </section>
  );
}