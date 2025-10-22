
import React from 'react';
import { MenuIcon, SearchIcon } from '../Icons';
import useScreenSize from '../../hooks/useScreenSize';

const Header: React.FC = () => {
  const { isDesktop } = useScreenSize();

  return (
    <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-10 shadow-sm">
      <div className="px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          {!isDesktop && (
            <button className="p-2 -ml-2 text-brand-text-light">
              <MenuIcon className="h-6 w-6" />
            </button>
          )}
          <h1 className="text-xl md:text-2xl font-bold text-brand-text text-center flex-1 md:flex-none">
            allrecipy
          </h1>
          {isDesktop && <div className="w-10"></div>}
        </div>
        <div className="pb-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <SearchIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Quick find: tags, recipes & more"
              className="w-full bg-gray-100 border border-gray-200 rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-green/50 focus:border-brand-green"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
