const locationIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
  </svg>
);

export function JogoCard({ location, dateTime, homeTeam, awayTeam }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <div className="flex justify-between items-center text-sm text-gray-500">
        <div className="flex items-center gap-2">
          {locationIcon}
          <span>{location}</span>
        </div>
        <span className="font-semibold text-gray-800 bg-gray-100 px-3 py-1 rounded-full">{dateTime}</span>
      </div>
      <div className="flex justify-between items-center my-4 text-center">
        <p className="text-2xl font-bold text-slate-800 w-2/5">{homeTeam}</p>
        <span className="text-xl font-semibold text-yellow-500 w-1/5">VS</span>
        <p className="text-2xl font-bold text-slate-800 w-2/5">{awayTeam}</p>
      </div>
    </div>
  );
}
