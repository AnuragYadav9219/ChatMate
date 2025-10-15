import { Routes, Route, useLocation, Outlet } from "react-router-dom";
import Sidebar from "../../components/Sidebar/Sidebar";
import Reels from "../../components/Reels/Reels";
import CreateReelsForm from "../../components/Reels/CreateReelsForm";
import Profile from "../Profile/Profile";
import MiddlePart from "../../components/MiddlePart/MiddlePart";
import HomeRight from "../../components/HomeRight/HomeRight";
import { useDispatch, useSelector } from "react-redux";

const HomePage = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const jwt = localStorage.getItem("jwt");
  const auth = useSelector(store => store.auth);

  console.log("auth ", auth);

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-300">

      <main
        className="
          max-w-screen-xl 
          mx-auto 
          grid 
          grid-cols-1 
          md:grid-cols-[260px_1fr] 
          lg:grid-cols-[260px_1fr_300px] 
          px-3 sm:px-4 md:px-6
        "
      >

        {/* --- Left Sidebar --- */}
        <div className="hidden md:block h-screen sticky top-0">
          <Sidebar />
        </div>

        {/* --- Main Content --- */}
        <section className="py-4 sm:py-6 md:py-8 w-full">
          <div className="w-full max-w-[700px] mx-auto space-y-6 sm:space-y-8">
            <Outlet />
          </div>
        </section>

        {/* --- HomeRight Panel --- */}
        {location.pathname === "/home" && (
          <aside className="hidden lg:block w-full h-screen sticky top-0 py-6 overflow-y-auto no-scrollbar">
            <HomeRight />
          </aside>
        )}

      </main>
    </div>
  );
};

export default HomePage;
