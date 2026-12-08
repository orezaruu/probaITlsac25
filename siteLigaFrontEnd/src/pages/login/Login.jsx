import { useState } from "react"
import "./Login.css"
import InputNeObraznic from "../sign_up/input/input.jsx"
import mailImage from "../../assets/mailImage.svg"
import pass1Image from "../../assets/password1Image.svg"

export default function Login({ changePage, onLoginSuccess }) {
  const [mode, setMode] = useState("login") // "login" sau "forgot"
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [eroare, setEroare] = useState("")
  const [succes, setSucces] = useState("")

  async function handleLogin(e) {
    e.preventDefault()
    setEroare("")

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      })

      const data = await res.json()

      if (!res.ok) {
        setEroare(data.mesaj || "Date gresite!")
        return
      }

      onLoginSuccess(data.user, data.token)
    } catch (err) {
      setEroare("Serverul backend nu este pornit!")
    }
  }

  async function handleGoogleLogin() {
    setEroare("")
    try {
      const res = await fetch("http://localhost:5000/api/auth/google", {
        method: "POST"
      })
      const data = await res.json()
      if (res.ok) {
        onLoginSuccess(data.user, data.token)
      }
    } catch (err) {
      setEroare("Eroare la conectarea cu Google.")
    }
  }

  async function handleForgot(e) {
    e.preventDefault()
    setEroare("")
    setSucces("")

    try {
      const res = await fetch("http://localhost:5000/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      })
      const data = await res.json()
      if (!res.ok) {
        setEroare(data.mesaj)
        return
      }
      setSucces(data.mesaj)
    } catch (err) {
      setEroare("Serverul backend nu este pornit!")
    }
  }

  return (
    <div className="login-page">
      <div className="login-container">
        {mode === "login" ? (
          <>
            <h1>Intra in cont</h1>
            {eroare && <div className="error-box">{eroare}</div>}

            <form onSubmit={handleLogin}>
              <InputNeObraznic
                text={"E-mail:"}
                image={mailImage}
                tip={"email"}
                valoare={email}
                setThing={setEmail}
              />
              <InputNeObraznic
                text={"Password:"}
                image={pass1Image}
                tip={"password"}
                valoare={password}
                setThing={setPassword}
              />

              <div className="button-wrapper">
                <button type="submit" className="btn-dark">
                  Login
                </button>
              </div>
            </form>

            <button className="google-btn" onClick={handleGoogleLogin}>
              G • Sign in with Google
            </button>

            <div className="login-links">
              <button
                className="link-btn"
                onClick={() => {
                  setEroare("")
                  setSucces("")
                  setMode("forgot")
                }}
              >
                Forgot password?
              </button>
              <span>
                Nu ai cont?{" "}
                <button className="link-btn" onClick={() => changePage("register")}>
                  Register
                </button>
              </span>
            </div>
          </>
        ) : (
          <>
            <h1>Forgot password</h1>
            {eroare && <div className="error-box">{eroare}</div>}
            {succes && <div className="success-box">{succes}</div>}

            <form onSubmit={handleForgot}>
              <InputNeObraznic
                text={"E-mail:"}
                image={mailImage}
                tip={"email"}
                valoare={email}
                setThing={setEmail}
              />
              <div className="button-wrapper">
                <button type="submit" className="btn-dark">
                  Send
                </button>
              </div>
            </form>

            <div className="login-links">
              <button
                className="link-btn"
                onClick={() => {
                  setEroare("")
                  setSucces("")
                  setMode("login")
                }}
              >
                ← Inapoi la Login
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}