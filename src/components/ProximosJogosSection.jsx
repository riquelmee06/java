import { forwardRef } from 'react';
import { JogoCard } from './JogoCard';
import { SectionTitle } from './SectionTitle';

export const ProximosJogosSection = forwardRef(function ProximosJogosSection({ jogos }, ref) {
  return (
    <section ref={ref} className="mt-16">
      <SectionTitle
        title="Próximos Jogos"
        subtitle="Não perca os grandes confrontos"
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {jogos.map((jogo) => (
          <JogoCard
            key={jogo.homeTeam}
            location={jogo.location}
            dateTime={jogo.dateTime}
            homeTeam={jogo.homeTeam}
            awayTeam={jogo.awayTeam}
          />
        ))}
      </div>
    </section>
  );
});