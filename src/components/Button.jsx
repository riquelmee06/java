export function Button({ variant, icon, children, onClick }) {
  const baseStyles = "flex items-center justify-center gap-2 font-bold py-3 px-6 rounded-lg transition-colors duration-300";

  const variantStyles = {
    primary: "bg-yellow-500 text-slate-900 hover:bg-yellow-600",
    secondary: "bg-slate-800/60 text-white hover:bg-slate-700/80 border border-slate-600",
  };

  return (
    <button onClick={onClick} className={`${baseStyles} ${variantStyles[variant]}`}>
      {icon}
      {children}
    </button>
  );
}






