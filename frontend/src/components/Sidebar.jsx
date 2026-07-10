import {
    LayoutDashboard,
    Music,
    Heart,
    Clock,
    Settings,
    Headphones,
  } from "lucide-react";

  import { NavLink } from "react-router-dom";
  
  function Sidebar()  {
    return (
      <div className="w-72 border-r border-slate-800/50 p-6 bg-[#070b1d] ">
  
<ul className="space-y-10">

{/* <NavLink
  to="/dashboard"
  className={({ isActive }) =>
    `relative left-5 w-67 flex items-center gap-3 p-2 rounded-lg cursor-pointer transition duration-300 ${
      isActive
        ? "bg-violet-500/20 text-violet-400"
        : "hover:bg-slate-800 hover:text-violet-400"
    }`
  }
>
  <LayoutDashboard size={20} />
  Dashboard
</NavLink> */}

<NavLink
  to="/nowplaying"
  className={({ isActive }) =>
    `relative left-5 w-67 flex items-center gap-3 p-2 rounded-lg cursor-pointer transition duration-300 ${
      isActive
        ? "bg-violet-500/20 text-violet-400"
        : "hover:bg-slate-800 hover:text-violet-400"
    }`
  }
>
  <Headphones size={20} />
  Now Playing
</NavLink>

<NavLink
  to="/library"
  className={({ isActive }) =>
    `relative left-5 w-67 flex items-center gap-3 p-2 rounded-lg cursor-pointer transition duration-300 ${
      isActive
        ? "bg-violet-500/20 text-violet-400"
        : "hover:bg-slate-800 hover:text-violet-400"
    }`
  }
>
  <Music size={20} />
  Library
</NavLink>

<NavLink
  to="/favorites"
  className={({ isActive }) =>
    `relative left-5 w-67 flex items-center gap-3 p-2 rounded-lg cursor-pointer transition duration-300 ${
      isActive
        ? "bg-violet-500/20 text-violet-400"
        : "hover:bg-slate-800 hover:text-violet-400"
    }`
  }
>
  <Heart size={20} />
  Favorites
</NavLink>

<NavLink
  to="/recent"
  className={({ isActive }) =>
    `relative left-5 w-67 flex items-center gap-3 p-2 rounded-lg cursor-pointer transition duration-300 ${
      isActive
        ? "bg-violet-500/20 text-violet-400"
        : "hover:bg-slate-800 hover:text-violet-400"
    }`
  }
>
  <Clock size={20} />
  Recent
</NavLink>

<NavLink
  to="/settings"
  className={({ isActive }) =>
    `relative left-5 w-67 flex items-center gap-3 p-2 rounded-lg cursor-pointer transition duration-300 ${
      isActive
        ? "bg-violet-500/20 text-violet-400"
        : "hover:bg-slate-800 hover:text-violet-400"
    }`
  }
>
  <Settings size={20} />
  Settings
</NavLink>

</ul>
  
      </div>
    );
  }
  
  export default Sidebar;