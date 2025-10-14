import { NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="bg-slate-900 shadow-md">
      <nav className="container mx-auto flex items-center justify-between px-8 py-3">
        <NavLink to="/" className="flex items-center space-x-2">
          <span className="text-yellow-500 text-3xl">🏆</span>
        </NavLink>

        <ul className="flex space-x-8 font-medium">
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `pb-1 border-b-2 transition-colors duration-200 hover:text-yellow-400 ${
                  isActive
                    ? 'text-yellow-400 border-yellow-400'
                    : 'text-gray-300 border-transparent'
                }`
              }
            >
              Início
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/time"
              className={({ isActive }) =>
                `pb-1 border-b-2 transition-colors duration-200 hover:text-yellow-400 ${
                  isActive
                    ? 'text-yellow-400 border-yellow-400'
                    : 'text-gray-300 border-transparent'
                }`
              }
            >
              Times
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;