
import React from "react";
import { Link } from "react-router-dom";
import { Home, DollarSign, PieChart, Settings, TrendingUp } from "lucide-react";

const Sidebar = () => {
  return (
    <div className="h-full flex flex-col bg-sidebar border-r border-sidebar-border">
      <div className="p-4 border-b border-sidebar-border">
        <h1 className="font-bold text-xl text-sidebar-foreground">ExpenseTracker</h1>
      </div>
      
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          <li>
            <Link to="/" className="flex items-center text-sidebar-foreground hover:bg-sidebar-accent rounded-md p-2 transition-colors">
              <Home className="h-5 w-5 mr-3" />
              <span>Dashboard</span>
            </Link>
          </li>
          <li>
            <Link to="/expenses" className="flex items-center text-sidebar-foreground hover:bg-sidebar-accent rounded-md p-2 transition-colors">
              <DollarSign className="h-5 w-5 mr-3" />
              <span>Expenses</span>
            </Link>
          </li>
          <li>
            <Link to="/income" className="flex items-center text-sidebar-foreground hover:bg-sidebar-accent rounded-md p-2 transition-colors">
              <TrendingUp className="h-5 w-5 mr-3" />
              <span>Income</span>
            </Link>
          </li>
          <li>
            <Link to="/reports" className="flex items-center text-sidebar-foreground hover:bg-sidebar-accent rounded-md p-2 transition-colors">
              <PieChart className="h-5 w-5 mr-3" />
              <span>Reports</span>
            </Link>
          </li>
          <li>
            <Link to="/settings" className="flex items-center text-sidebar-foreground hover:bg-sidebar-accent rounded-md p-2 transition-colors">
              <Settings className="h-5 w-5 mr-3" />
              <span>Settings</span>
            </Link>
          </li>
        </ul>
      </nav>
      
      <div className="p-4 border-t border-sidebar-border">
        <div className="text-sm text-sidebar-foreground/70">
          © 2025 ExpenseTracker
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
