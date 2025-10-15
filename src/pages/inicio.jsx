import { useRef } from 'react';
import { Hero } from '../components/Hero';
import { NoticiasSection } from '../components/NoticiasSection';
import { ProximosJogosSection } from '../components/ProximosJogosSection';

const noticiasData = [
    { tag: 'Destaques', title: 'Santos goleia com show de Ney', description: 'Em uma partida eletrizante, o Santos FC dominou o jogo com uma atuação brilhante de Neymar, que marcou três gols e deu duas assistências.', time: '2 horas atrás' },
    { tag: 'Notícias', title: 'Palmeiras anuncia demissão de Abel Ferreira ', description: 'O Palmeiras oficializou a saída do técnico Abel Ferreira nesta temporada. Apesar do histórico de conquistas pelo clube, o treinador foi desligado.', time: '5 horas atrás' },
    { tag: 'Jogadores', title: 'Calleri volta com tudo marcando dois gols em jogo', description: 'Calleri voltou em grande estilo, marcando dois gols em sua reestreia pelo São Paulo. Após se recuperar de lesão, o atacante mostrou ritmo e confiança.', time: '1 dia atrás' },
];

const jogosData = [
  { location: "Maracanã", dateTime: "Sábado, 16:00", homeTeam: "Flamengo", awayTeam: "Vasco" },
  { location: "Allianz Parque", dateTime: "Domingo, 18:00", homeTeam: "Palmeiras", awayTeam: "Corinthians" },
  { location: "Mineirão", dateTime: "Sábado, 20:00", homeTeam: "Atlético-MG", awayTeam: "Cruzeiro" },
  { location: "Arena Fonte Nova", dateTime: "Domingo, 17:00", homeTeam: "Bahia", awayTeam: "Vitória" },
  { location: "Arena da Baixada", dateTime: "Sábado, 19:00", homeTeam: "Athletico-PR", awayTeam: "Coritiba" },
  { location: "Vila Belmiro", dateTime: "Domingo, 16:00", homeTeam: "Santos", awayTeam: "São Paulo" }
];




export function InicioPage() {
  const jogosSectionRef = useRef(null);

    const handleScrollToJogos = () => {
    jogosSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

    return (
    <>
      <Hero onScrollClick={handleScrollToJogos} />
      <div className="container mx-auto px-4 py-16">
        <NoticiasSection noticias={noticiasData} />
        <ProximosJogosSection ref={jogosSectionRef} jogos={jogosData} />
      </div>
    </>
  );
}
