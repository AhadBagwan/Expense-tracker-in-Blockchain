
import React from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import { Home, DollarSign, PieChart, Settings, TrendingUp } from "lucide-react";

const Layout = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar - hidden on mobile */}
      <div className="hidden md:block md:w-64">
        <Sidebar />
      </div>
      
      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-6 pb-16 md:pb-6">
          <Outlet />
        </main>
      </div>
      
      {/* Mobile navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-10 bg-sidebar border-t border-sidebar-border">
        <div className="flex justify-around py-2">
          <Link to="/" className={`flex flex-col items-center px-2 py-1 ${isActive('/') ? 'text-primary' : 'text-sidebar-foreground'}`}>
            <Home className="h-5 w-5" />
            <span className="text-xs mt-1">Dashboard</span>
          </Link>
          <Link to="/expenses" className={`flex flex-col items-center px-2 py-1 ${isActive('/expenses') ? 'text-primary' : 'text-sidebar-foreground'}`}>
            <DollarSign className="h-5 w-5" />
            <span className="text-xs mt-1">Expenses</span>
          </Link>
          <Link to="/income" className={`flex flex-col items-center px-2 py-1 ${isActive('/income') ? 'text-primary' : 'text-sidebar-foreground'}`}>
            <TrendingUp className="h-5 w-5" />
            <span className="text-xs mt-1">Income</span>
          </Link>
          <Link to="/reports" className={`flex flex-col items-center px-2 py-1 ${isActive('/reports') ? 'text-primary' : 'text-sidebar-foreground'}`}>
            <PieChart className="h-5 w-5" />
            <span className="text-xs mt-1">Reports</span>
          </Link>
          <Link to="/settings" className={`flex flex-col items-center px-2 py-1 ${isActive('/settings') ? 'text-primary' : 'text-sidebar-foreground'}`}>
            <Settings className="h-5 w-5" />
            <span className="text-xs mt-1">Settings</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Layout;
