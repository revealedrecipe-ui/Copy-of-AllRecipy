
import React from 'react';
import { NavLink } from 'react-router-dom';
import { HomeIcon, BookOpenIcon, CalendarIcon, SparklesIcon, LinkIcon } from '../Icons';

const navItems = [
  { to: '/', text: 'Home', icon: HomeIcon },
  { to: '/recipes', text: 'Recipes', icon: BookOpenIcon },
  { to: '/ai-chef', text: 'AI Chef', icon: SparklesIcon },
  { to: '/planner', text: 'Planner', icon: CalendarIcon },
  { to: '/import-recipe', text: 'Import', icon: LinkIcon },
];

const BottomNav: React.FC = () => {
  const baseLinkClass = "flex flex-col items-center justify-center w-full transition-colors duration-200 pt-1";
  const inactiveLinkClass = "text-gray-500";
  const activeLinkClass = "text-brand-green";

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white/90 backdrop-blur-sm border-t border-gray-200 flex justify-around items-center z-20 shadow-[-2px_0px_10px_rgba(0,0,0,0.1)]">
      {navItems.map((item, index) => {
        if (item.text === 'AI Chef') {
            return (
                <NavLink key={index} to={item.to} className="flex items-center justify-center">
                    <div className="bg-brand-orange text-white rounded-full p-3 -mt-8 shadow-lg shadow-orange-200 ring-4 ring-white">
                        <item.icon className="h-8 w-8" />
                    </div>
                </NavLink>
            );
        }
        return (
            <NavLink
              key={index}
              to={item.to}
              className={({ isActive }) => `${baseLinkClass} ${isActive ? activeLinkClass : inactiveLinkClass}`}
            >
              <item.icon className="h-6 w-6 mb-1" />
              <span className="text-xs font-medium">{item.text}</span>
            </NavLink>
        );
      })}
    </nav>
  );
};

export default BottomNav;