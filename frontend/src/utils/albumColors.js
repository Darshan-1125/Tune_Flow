const gradients = [
    "from-violet-500 to-pink-500",
    "from-blue-500 to-cyan-500",
    "from-green-500 to-emerald-500",
    "from-orange-500 to-red-500",
    "from-yellow-500 to-orange-500",
    "from-purple-500 to-indigo-500",
    "from-rose-500 to-pink-500",
    "from-sky-500 to-blue-500",
  ];
  
  export function getGradient(name = "") {
    if (!name) {
      return "from-slate-700 to-slate-800";
    }
  
    const gradients = [
      "from-pink-500 to-red-500",
      "from-blue-500 to-cyan-500",
      "from-green-500 to-emerald-500",
      "from-yellow-500 to-orange-500",
      "from-purple-500 to-violet-500",
      "from-indigo-500 to-blue-500",
    ];
  
    const index = name.length % gradients.length;
  
    return gradients[index];
  }