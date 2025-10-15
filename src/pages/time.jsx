import { useRef } from 'react';
import { ClassificacaoSection } from '../components/ClassificacaoSection';
import { SectionTitle } from '../components/SectionTitle';
import { DeclaracaoForm } from '../components/DeclaracaoForm';
import { Button } from '../components/Button';

import santosLogo from '../assets/escudos/santos.png';
import palmeirasLogo from '../assets/escudos/palmeiras.png';
import flamengoLogo from '../assets/escudos/flamengo.png';
import corinthiansLogo from '../assets/escudos/corinthians.png';
import atleticoMgLogo from '../assets/escudos/atleticoMg.png';
import saoPauloLogo from '../assets/escudos/saoPaulo.png';
import athleticoPrLogo from '../assets/escudos/athleticoPr.png';
import cruzeiroLogo from '../assets/escudos/cruzeiro.png';
import bahiaLogo from '../assets/escudos/bahia.png';
import vascoLogo from '../assets/escudos/vasco.png';
import vitoriaLogo from '../assets/escudos/vitoria.png';
import coritibaLogo from '../assets/escudos/coritiba.png';

import iconcoracao from '../assets/icon-coracao.png';

const timesData = [
  { nome: 'Santos', logo: santosLogo, pontos: 81, vitorias: 25, empates: 6, derrotas: 7, saldoGols: 40 },
  { nome: 'Palmeiras', logo: palmeirasLogo, pontos: 74, vitorias: 22, empates: 8, derrotas: 8, saldoGols: 35 },
  { nome: 'Flamengo', logo: flamengoLogo, pontos: 71, vitorias: 21, empates: 8, derrotas: 9, saldoGols: 32 },
  { nome: 'Corinthians', logo: corinthiansLogo, pontos: 68, vitorias: 20, empates: 8, derrotas: 10, saldoGols: 25 },
  { nome: 'Atlético-MG', logo: atleticoMgLogo, pontos: 65, vitorias: 19, empates: 8, derrotas: 11, saldoGols: 21 },
  { nome: 'São Paulo', logo: saoPauloLogo, pontos: 62, vitorias: 18, empates: 8, derrotas: 12, saldoGols: 18 },
  { nome: 'Athletico-PR', logo: athleticoPrLogo, pontos: 58, vitorias: 17, empates: 7, derrotas: 14, saldoGols: 15 },
  { nome: 'Cruzeiro', logo: cruzeiroLogo, pontos: 53, vitorias: 14, empates: 11, derrotas: 13, saldoGols: 9 },
  { nome: 'Bahia', logo: bahiaLogo, pontos: 49, vitorias: 13, empates: 10, derrotas: 15, saldoGols: 2 },
  { nome: 'Vasco', logo: vascoLogo, pontos: 45, vitorias: 12, empates: 9, derrotas: 17, saldoGols: -5 },
  { nome: 'Vitória', logo: vitoriaLogo, pontos: 43, vitorias: 11, empates: 10, derrotas: 17, saldoGols: -11 },
  { nome: 'Coritiba', logo: coritibaLogo, pontos: 40, vitorias: 10, empates: 10, derrotas: 18, saldoGols: -15 },
];

const teamNamesForForm = timesData.map(time => time.nome).sort();

export function TimePage() {
    const formSectionRef = useRef(null);

    const handleScrollToForm = () => {
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  return (
    <div className="container mx-auto px-4 py-16">
        <div className="flex justify-center mb-12">
            <Button
          variant="primary" 
          icon={<img src={iconcoracao} alt='Ícone de coração' className="w-8 h-8" />}
          onClick={handleScrollToForm} 
          className="shadow-2xl hover:shadow-2xl hover:-translate-y-1 active:scale-95"
        >
          Fazer uma declaração para o seu time
        </Button>
      </div>

      <ClassificacaoSection times={timesData} />

      <div ref={formSectionRef} className="mt-24 max-w-2xl mx-auto">
        <div className="text-center">
          <SectionTitle 
            title="Declare Seu Amor"
            subtitle="Deixe uma mensagem de apoio ao seu time do coração"
          />
        </div>
        <div className="mt-8 bg-white p-8 rounded-xl shadow-md border border-slate-200">
          <DeclaracaoForm teamNames={teamNamesForForm} />
        </div>
      </div>
    </div>
  );
}
