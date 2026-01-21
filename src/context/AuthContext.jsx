import { createContext, useState } from "react";

export const AuthContext=createContext();

export const AuthProvider=({children})=>{
    const[isLoggedIn,setIsLoggedIn]=useState(false);
    const[selectedSkill,setSelectedSkill]=useState(null);

    const login =()=>setIsLoggedIn(true);
    const logout=()=>setIsLoggedIn(false);

    return(
        <AuthContext.Provider
        value={{
            isLoggedIn,
            login, 
            logout,
            selectedSkill,
            setSelectedSkill
        }}>{children}</AuthContext.Provider>
    )

}