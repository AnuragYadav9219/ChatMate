import React from "react";
import { Avatar, Divider, Menu, MenuItem, IconButton, Tooltip } from "@mui/material";
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useLocation, useNavigate } from "react-router-dom";
import navigationMenu from "./SidebarNavigation";
import { useDispatch, useSelector } from "react-redux";
import { logoutAction } from "../../Redux/Auth/logoutAction";

const Sidebar = () => {
  const auth = useSelector((store) => store.auth);
  const dispatch = useDispatch();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="h-screen flex flex-col bg-slate-100 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-colors duration-300 w-[280px]">

      {/* Logo */}
      <div className="px-6 pt-7 pb-4">
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white tracking-wide">
          Chat
          <span className="bg-gradient-to-r from-indigo-500 to-blue-500 bg-clip-text text-transparent">
            Mate
          </span>
        </h1>
      </div>

      {/* Navigation Menu - Inset Design */}
      <div className="flex flex-col space-y-2 px-4 flex-grow overflow-y-auto no-scrollbar py-4">
        {navigationMenu.map((item, index) => {
          const isActive = location.pathname === item.path;
          return (
            <Tooltip key={index} title={item.title} placement="right" arrow>
              <div
                onClick={() => navigate(item.path)}
                className={`
                  group flex items-center space-x-4 p-3 rounded-lg cursor-pointer transition-all duration-200
                  ${isActive
                    ? "bg-white dark:bg-slate-950 text-indigo-600 dark:text-indigo-400 font-semibold shadow-inner shadow-slate-300/50 dark:shadow-black/50 border border-slate-200/80 dark:border-slate-800"
                    : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-200/60 dark:hover:bg-slate-800"
                  }
                `}
              >
                {/* Playful rotation on the active icon */}
                <span className={`text-2xl transition-transform duration-300 ${isActive ? "rotate-6" : ""}`}>
                  {item.icon}
                </span>
                <p className="text-base">{item.title}</p>
              </div>
            </Tooltip>
          );
        })}
      </div>

      {/* User Profile + Dropdown - Clean & Minimal */}
      <div className="p-3 mt-auto">
        <div className="group flex items-center justify-between p-2 rounded-lg transition-colors duration-200 hover:bg-slate-200/60 dark:hover:bg-slate-800">
          <div className="flex items-center space-x-3">
            <Avatar
              src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg"
              alt="User Avatar"
              sx={{ width: 40, height: 40 }}
            />
            <div className="flex flex-col">
              <p className="font-semibold text-sm text-slate-800 dark:text-white truncate max-w-[120px]">
                {auth.user?.firstName + " " + auth.user?.lastName}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">@{auth.user?.firstName.toLowerCase() + "_" + auth.user?.lastName.toLowerCase()}</p>
            </div>
          </div>

          <IconButton
            aria-controls={open ? "profile-menu" : undefined}
            aria-haspopup="true"
            aria-expanded={open ? "true" : undefined}
            onClick={handleClick}
            size="small"
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          >
            <MoreVertIcon className="text-slate-600 dark:text-slate-300" />
          </IconButton>

          <Menu
            id="profile-menu"
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            anchorOrigin={{ vertical: "top", horizontal: "right" }}
            transformOrigin={{ vertical: "bottom", horizontal: "right" }}
            PaperProps={{
              className: "bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl shadow-2xl rounded-xl border border-slate-200 dark:border-slate-700 mt-2",
              elevation: 0,
            }}
          >
            <MenuItem onClick={() => { handleClose(); navigate("/profile"); }}>Profile</MenuItem>
            <MenuItem onClick={handleClose}>My account</MenuItem>
            <Divider sx={{ my: 0.5, borderColor: 'rgba(150,150,150,0.2)' }} />

            <MenuItem
              sx={{ color: 'rgb(239 68 68)' }}
              onClick={() => {
                handleClose();
                dispatch(logoutAction());
                navigate("/login");
              }}
            >
              Logout
            </MenuItem>
          </Menu>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;