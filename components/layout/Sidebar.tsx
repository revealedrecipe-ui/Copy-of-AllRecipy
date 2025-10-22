
import React from 'react';
import { NavLink } from 'react-router-dom';
import { HomeIcon, BookOpenIcon, CalendarIcon, ShoppingCartIcon, CubeIcon, TagIcon, SparklesIcon, LinkIcon } from '../Icons';

const navItems = [
  { to: '/', text: 'Home', icon: HomeIcon },
  { to: '/recipes', text: 'Recipes', icon: BookOpenIcon },
  { to: '/ingredients', text: 'Ingredients', icon: TagIcon },
  { to: '/products', text: 'Products', icon: CubeIcon },
  { to: '/import-recipe', text: 'Import Recipe', icon: LinkIcon },
  { to: '/ai-chef', text: 'AI Chef', icon: SparklesIcon },
  { to: '/planner', text: 'Planner', icon: CalendarIcon },
  { to: '/grocery-list', text: 'Groceries', icon: ShoppingCartIcon },
];

const Sidebar: React.FC = () => {
  const baseLinkClass = "flex items-center p-3 my-1 rounded-lg transition-all duration-200";
  const inactiveLinkClass = "text-gray-600 hover:bg-brand-green-light hover:text-brand-green";
  const activeLinkClass = "bg-brand-green text-white shadow-md";

  return (
    <aside className="w-64 bg-white flex-shrink-0 p-4 border-r border-gray-200">
      <div className="flex items-center mb-8">
        <img src="https://picsum.photos/40/40" alt="logo" className="rounded-full mr-3"/>
        <h1 className="text-2xl font-bold text-brand-text">allrecipy</h1>
      </div>
      <nav>
        <ul>
          {navItems.map((item, index) => (
            <li key={index}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `${baseLinkClass} ${isActive ? activeLinkClass : inactiveLinkClass}`
                }
              >
                <item.icon className="h-6 w-6 mr-4" />
                <span className="font-medium">{item.text}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;