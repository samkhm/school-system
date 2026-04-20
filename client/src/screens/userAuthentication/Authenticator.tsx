import { useState } from "react"
import Login from "./login/Login"
import SignUp from "./signup/SignUp"

export default function Authenticator(){
    const [mode, setMode] = useState("login")
    return(
        <>
         {
            mode === "login" ? (
                <Login switchToSignUp={() => setMode("signUp")} />
            ) : (
                <SignUp switchToLogin={() => setMode("login")}/>
            )
         }
        </>
    )
}