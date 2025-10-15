export function TimeCard({ posicao, nome, logo, pontos, vitorias, empates, derrotas, saldoGols }) {
  const tagStyles = {
    '1º Lugar': 'bg-yellow-500 text-white',
    '2º Lugar': 'bg-slate-400 text-white',
    '3º Lugar': 'bg-orange-400 text-white',
  };
  
  const defaultTagStyle = 'bg-slate-200 text-slate-700'

  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="bg-slate-800 p-4 relative">
        <span className={`absolute top-2 left-2 text-xs font-bold px-2 py-1 rounded-full ${tagStyles[posicao] || defaultTagStyle}`}>
          {posicao}
        </span>
        <div className="w-24 h-24 mx-auto bg-white/10 rounded-full flex items-center justify-center">
          <img 
            src={logo} 
            alt={`Escudo do ${nome}`} 
            className="w-16 h-16 object-contain" 
          />
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-center text-2xl font-bold text-slate-900">{nome}</h3>
        <div className="flex justify-between items-center mt-4 border-t pt-4">
          <span className="text-slate-500 font-medium">Pontos</span>
          <span className="text-2xl font-bold text-slate-800">{pontos}</span>
        </div>
        <div className="grid grid-cols-3 gap-4 text-center mt-4 border-t pt-4">
          <div>
            <p className="text-slate-500 text-sm">Vitórias</p>
            <p className="font-bold text-lg">{vitorias}</p>
          </div>
          <div>
            <p className="text-slate-500 text-sm">Empates</p>
            <p className="font-bold text-lg">{empates}</p>
          </div>
          <div>
            <p className="text-slate-500 text-sm">Derrotas</p>
            <p className="font-bold text-lg">{derrotas}</p>
          </div>
        </div>
        <div className="flex justify-between items-center mt-4 border-t pt-4">
          <span className="text-slate-500 font-medium">Saldo de Gols</span>
          <span className="font-bold text-lg text-green-600">{saldoGols > 0 ? `+${saldoGols}` : saldoGols}</span>
        </div>
      </div>
    </div>
  );
}
