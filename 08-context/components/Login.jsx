import { useState } from "react";
import { useContext } from "react";
import UserContext from "../context/UserContext";
function Login() {
    const [username,setusername]=useState('')
    const[pass,setpass]=useState('')
    const { setuser } = useContext(UserContext)

    return(
        <div className="space-y-3 px-8 pb-8">
            <input
                type="text"
                value={username}
                onChange={(e)=>setusername(e.target.value)}
                placeholder="Username"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
            />
            <input
                type="text"
                value={pass}
                onChange={(e)=>setpass(e.target.value)}
                placeholder="Password"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
            />
            <button
                onClick={()=>setuser({ username, pass })}
                className="w-full rounded-lg bg-emerald-600 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 active:scale-[0.99]"
            >
                Submit
            </button>
        </div>
    )
}
export default Login
