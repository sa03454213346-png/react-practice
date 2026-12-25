import UserContext from "../context/UserContext"
import { useContext } from "react"

function Profile() {
    const { user } = useContext(UserContext)

    return (
        <div className="border-t border-slate-100 bg-slate-50 px-8 py-6 text-center">
            <p className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-400">Profile</p>

            {user
                ? <h1 className="text-base font-medium text-slate-500">Welcome {user.username}</h1>
                : <h1 className="text-base font-medium text-slate-500">login please</h1>
            }
        </div>
    )
}
export default Profile
