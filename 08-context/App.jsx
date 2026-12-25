import Login from "./components/Login";
import Profile from "./components/Profile";
import UserContextProvider from "./context/UserContextProvider";

function App() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-50 to-slate-100 flex items-center justify-center p-4">
            <div className="w-full max-w-sm overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xl shadow-slate-200/60">
                {/* Brand header */}
                <div className="px-8 pb-6 pt-8 text-center">
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600 text-xl font-bold text-white">
                        C
                    </div>
                    <h1 className="text-lg font-semibold text-slate-900">Context Demo</h1>
                    <p className="mt-1 text-sm text-slate-400">Sign in to continue</p>
                </div>

               <UserContextProvider>
                 <Login/>
                 <Profile/>
                </UserContextProvider>
            </div>
        </div>
    )
}
export default App
