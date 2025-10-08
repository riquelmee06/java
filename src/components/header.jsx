import React from "react";

function Header() {
  return (
    <header className="bg-white shadow-sm fixed w-full top-0 left-0 z-50">
      <nav className="flex items-center justify-between px-8 py-3">
    
        <div className="flex items-center space-x-2">
          <span className="text-green-600 text-2xl">🏆</span>
        </div>

        
        <ul className="flex space-x-8 text-gray-600 font-medium">
          <li>
            <a href="#" className="text-green-600 border-b-2 border-green-600 pb-1">
              Início
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-green-600">
              Times
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;