import usertheme from "../context/theme"
import { useContext } from "react"
function ThemeBtn() {
  const {setthememode,thememode}=useContext(usertheme)
    
    return (
        <label className="relative inline-flex cursor-pointer items-center">
            <input type="checkbox" className="peer sr-only"
            checked={thememode==="dark"}
            onChange={(e) => setthememode(e.target.checked ? "dark" : "light")}
            />
            <div className="h-6 w-11 rounded-full bg-slate-300 transition-colors after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition-all peer-checked:bg-emerald-600 peer-checked:after:translate-x-5 dark:bg-slate-600"></div>
            <span className="ml-3 select-none text-sm font-medium text-slate-700 transition-colors dark:text-slate-200"
            
            >  
                Dark mode
            </span>
        </label>
    )
}

export default ThemeBtn
