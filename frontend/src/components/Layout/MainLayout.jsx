import { Outlet } from "react-router-dom";
import Sidebar from "../Sidebar/Sidebar";

const MainLayout = () => {
  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 bg-slate-50 dark:bg-slate-900 overflow-y-auto p-6 transition-colors duration-300">
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
