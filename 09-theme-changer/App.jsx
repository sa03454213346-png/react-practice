import ThemeBtn from "./components/ThemeBtn"
import Card from "./components/Card"
import UserThemeProvider from "./context/ThemeProvider"

function App() {
    return (
        <div className="flex min-h-screen flex-wrap items-center justify-center bg-slate-100 p-4 transition-colors dark:bg-slate-900">
            <div className="w-full max-w-sm">
                <div className="mb-4 flex justify-end">
                    
                </div>
                <UserThemeProvider>
                    <ThemeBtn/>
                    <Card/>
                </UserThemeProvider>
            </div>
        </div>
    )
}

export default App
