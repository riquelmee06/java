import { TimeCard } from './TimeCard';
import { SectionTitle } from './SectionTitle';

export function ClassificacaoSection({ times }) {
  return (
    <section>
      <div className="text-center">
        <SectionTitle 
          title="Classificação do Campeonato"
          subtitle="Veja a pontuação e estatísticas do seu time"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {times.map((time, index) => (
          <TimeCard
            key={time.nome}
            posicao={`${index + 1}º Lugar`}
            nome={time.nome}
            logo={time.logo}
            pontos={time.pontos}
            vitorias={time.vitorias}
            empates={time.empates}
            derrotas={time.derrotas}
            saldoGols={time.saldoGols}
          />
        ))}
      </div>
    </section>
  );
}
