import { useEffect, useState } from "react";

export default function DarkModeToggle(){
  const [dark,setDark] = useState(true);
  useEffect(()=>{
    document.documentElement.classList.toggle("dark", dark);
  },[dark]);

  return (
    <button onClick={()=>setDark(d=>!d)} className="px-4 py-2 rounded-md bg-[#151728]">
      {dark ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}
