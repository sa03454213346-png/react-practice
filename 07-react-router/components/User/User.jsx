import { useParams } from "react-router-dom"

// 🧠 GRIND #4 — import ready.
//    1) function ke andar (return se UPAR): const { userid } = useParams()
//    2) UI mein userid dikhao -> User: {userid}


function User() {
  const {userid}=useParams()
  return (
    <div className="min-h-[70vh] grid place-items-center bg-slate-50 text-2xl font-bold text-slate-700">
    User:{userid}
    </div>
  )
}

export default User
