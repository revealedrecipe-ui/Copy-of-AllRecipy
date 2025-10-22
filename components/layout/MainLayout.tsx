
import React from 'react';
import { Outlet } from 'react-router-dom';
import useScreenSize from '../../hooks/useScreenSize';
import Header from './Header';
import Sidebar from './Sidebar';
import BottomNav from './BottomNav';

const MainLayout: React.FC = () => {
  const { isDesktop } = useScreenSize();

  return (
    <div className="flex h-screen bg-brand-gray text-brand-text">
      {isDesktop && <Sidebar />}
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 pb-20 md:pb-6">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
      {!isDesktop && <BottomNav />}
    </div>
  );
};

export default MainLayout;
