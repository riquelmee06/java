import React from "react";

function Header() {
  return (
    <header className="yellow-500 shadow-sm fixed w-full top-0 left-0 z-50">
      <nav className="flex items-center justify-between px-8 py-3">
    
        <div className="flex items-center space-x-2">
          <span className="yellow-500 text-2xl">🏆</span>
        </div>

        
        <ul className="flex space-x-8 text-gray-600 font-medium">
          <li>
            <a href="#" className="yellow-500 border-b-2 yellow-500 pb-1">
              Início
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-yellow-500">
              Times
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;