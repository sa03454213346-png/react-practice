import { useState,useEffect } from "react";
import usertheme from "./theme";
function UserThemeProvider({children}) {
    const[thememode,setthememode]=useState("light")
    useEffect(() => {
   document.querySelector('html').classList.remove("light", "dark")
   document.querySelector('html').classList.add(thememode)
}, [thememode]) 
    return(
        <div>
       <usertheme.Provider value={{ thememode, setthememode}}>
            {children}
          </usertheme.Provider>
        </div>
    )
}

export default UserThemeProvider