
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="mb-8 text-center">
      <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600">
        Controle de Créditos
      </h1>
      <p className="text-gray-400 mt-2 text-lg">
        Gerencie os créditos dos seus clientes de forma fácil e visual.
      </p>
    </header>
  );
};

export default Header;
