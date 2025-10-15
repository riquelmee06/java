import { Link } from 'react-router-dom';
import { Button } from './Button';
import homefoto from '../assets/homefoto.jpg';
import icontimes from '../assets/icontimes.png';


const calendarIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0h18" />
  </svg>
);

export function Hero({ onScrollClick }) {
  return (
    <section
      className="relative h-[60vh] flex items-center justify-center text-white bg-cover bg-center"
      style={{ backgroundImage: `url('${homefoto}')` }}
    >
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="relative z-10 text-center px-4">
        <h1 className="text-5xl md:text-7xl font-extrabold drop-shadow-lg">
          Viva a Paixão do Futebol
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto drop-shadow-md">
          Acompanhe as últimas notícias, resultados e estatísticas dos seus times favoritos.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/time">
            <Button variant="primary" 
            icon={<img src={icontimes} alt="Ícone de times" className="w-6 h-6" />}>
              Conhecer os Times
            </Button>
          </Link>
          <Button variant="secondary" icon={calendarIcon} onClick={onScrollClick}>
            Próximos Jogos
          </Button>
        </div>
      </div>
    </section>
  );
}