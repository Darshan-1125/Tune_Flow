function Navbar({
    searchTerm,
    setSearchTerm,
  }) {
    return (
      <div className="h-20 border-b border-slate-800 flex items-center justify-between px-6">
  
        <h1 className="absolute left-6 right-5 text-4xl font-bold text-violet-500 mb-10">
          TuneFlow
        </h1>
  
        <input
          type="text"
          placeholder="   Search music..."
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm( e.target.value)
          }
          className="
            absolute left-280
            h-9
            bg-slate-800
            px-10
            py-2
            rounded-xl
            w-80
            outline-none
            border
            border-slate-700
            focus:border-violet-500
            pl-10
            "
        />
  
      </div>
    );
  }
  
  export default Navbar;