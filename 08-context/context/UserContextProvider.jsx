import UserContext from "./UserContext";
import { useState } from "react";
function UserContextProvider({ children }) {
    const [user, setuser] = useState(null)
    return (
        <div>
          <UserContext.Provider value={{ user, setuser }}>
            {children}
          </UserContext.Provider>
        </div>
    )
}
export default UserContextProvider
