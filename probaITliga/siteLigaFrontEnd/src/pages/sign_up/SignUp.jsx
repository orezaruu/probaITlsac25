import "./SignUp.css"
import InputNeObraznic from "./input/input.jsx"
import nameImage from "../../assets/nameImage.svg"
import phoneImage from "../../assets/phoneImage.svg"
import mailImage from "../../assets/mailImage.svg"
import pass1Image from "../../assets/password1Image.svg"
import pass2Image from "../../assets/password2Image.svg"
import { useState } from "react"

export default function SignUp({ changePage }) {
  const [remembername, setrememberName] = useState("")
  const [rememberphone, setrememberPhone] = useState("")
  const [remembermail, setrememberMail] = useState("")
  const [rememberpass1, setrememberPass1] = useState("")
  const [rememberpass2, setrememberPass2] = useState("")
  const [eroare, setEroare] = useState("")
  const [mesajSucces, setMesajSucces] = useState("")

  async function handleSignUp() {
    console.log("Name:", remembername)
    console.log("Phone:", rememberphone)
    console.log("Email:", remembermail)

    setEroare("")
    setMesajSucces("")

    if (!remembername || !rememberphone || !remembermail || !rememberpass1) {
      setEroare("Completeaza toate campurile!")
      return
    }

    if (rememberpass1 !== rememberpass2) {
      setEroare("Parolele nu coincid!")
      return
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: remembername,
          phone: rememberphone,
          email: remembermail,
          password: rememberpass1
        })
      })

      const data = await res.json()

      if (!res.ok) {
        setEroare(data.mesaj || "Eroare la inregistrare")
        return
      }

      setMesajSucces("Cont creat cu succes! Redirectionare la Login...")
      setTimeout(() => {
        changePage("login")
      }, 1000)
    } catch (err) {
      setEroare("Nu ma pot conecta la serverul backend!")
    }
  }

  return (
    <div className="signup-page">
      <div className="signup-container">
        <div className="title-wrapper">
          <h1>Pregatit sa devii influencer IT???</h1>
        </div>

        {eroare && <div className="error-box">{eroare}</div>}
        {mesajSucces && <div className="success-box">{mesajSucces}</div>}

        <div>
          <InputNeObraznic
            text={"Full name:"}
            image={nameImage}
            valoare={remembername}
            setThing={setrememberName}
          />

          <InputNeObraznic
            text={"Phone number:"}
            image={phoneImage}
            valoare={rememberphone}
            setThing={setrememberPhone}
          />

          <InputNeObraznic
            text={"E-mail adress:"}
            image={mailImage}
            tip={"email"}
            valoare={remembermail}
            setThing={setrememberMail}
          />

          <InputNeObraznic
            text={"Password:"}
            image={pass1Image}
            tip={"password"}
            valoare={rememberpass1}
            setThing={setrememberPass1}
          />

          <InputNeObraznic
            text={"Confirm Password:"}
            image={pass2Image}
            tip={"password"}
            valoare={rememberpass2}
            setThing={setrememberPass2}
          />
        </div>

        <div className="button-wrapper">
          <button className="btn-dark" onClick={handleSignUp}>
            Sign Up!
          </button>
        </div>

        <p className="switch-auth-text">
          Ai deja cont?{" "}
          <button className="link-btn" onClick={() => changePage("login")}>
            Login
          </button>
        </p>
      </div>
    </div>
  )
}