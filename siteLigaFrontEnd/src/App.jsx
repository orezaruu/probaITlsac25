import { useEffect, useState } from "react"
import "./App.css"
import Navbar from "./components/Navbar.jsx"
import Footer from "./components/Footer.jsx"
import ModalVlog from "./components/ModalVlog.jsx"
import Home from "./pages/home/Home.jsx"
import SignUp from "./pages/sign_up/SignUp.jsx"
import Login from "./pages/login/Login.jsx"
import VlogsPage from "./pages/vlogs/VlogsPage.jsx"
import Profile from "./pages/profile/Profile.jsx"

export default function App() {
  const [page, setPage] = useState("home")
  const [user, setUser] = useState(null)
  const [token, setToken] = useState("")
  const [vlogSelectat, setVlogSelectat] = useState(null)

  useEffect(() => {
    const savedToken = localStorage.getItem("token")
    const savedUser = localStorage.getItem("user")
    if (savedToken && savedUser) {
      setToken(savedToken)
      setUser(JSON.parse(savedUser))
    }
  }, [])

  function changePage(paginaNoua) {
    if (paginaNoua === "profile" && !user) {
      setPage("login")
      return
    }
    setPage(paginaNoua)
    window.scrollTo(0, 0)
  }

  function handleLoginSuccess(userData, userToken) {
    setUser(userData)
    setToken(userToken)
    localStorage.setItem("user", JSON.stringify(userData))
    localStorage.setItem("token", userToken)
    setPage("profile")
  }

  function handleLogout() {
    setUser(null)
    setToken("")
    localStorage.removeItem("user")
    localStorage.removeItem("token")
    setPage("home")
  }

  function handleUpdateUser(updatedUser) {
    setUser(updatedUser)
    localStorage.setItem("user", JSON.stringify(updatedUser))
  }

  return (
    <div className="app-container">
      <Navbar
        page={page}
        changePage={changePage}
        user={user}
        handleLogout={handleLogout}
      />

      <main className="main-content">
        {page === "home" && <Home user={user} changePage={changePage} />}

        {page === "register" && <SignUp changePage={changePage} />}

        {page === "login" && (
          <Login
            changePage={changePage}
            onLoginSuccess={handleLoginSuccess}
          />
        )}

        {page === "vlogs" && (
          <VlogsPage
            user={user}
            token={token}
            openVlog={(vlog) => setVlogSelectat(vlog)}
          />
        )}

        {page === "profile" && (
          <Profile
            user={user}
            token={token}
            onUpdateUser={handleUpdateUser}
            openVlog={(vlog) => setVlogSelectat(vlog)}
          />
        )}
      </main>

      <Footer />

      {vlogSelectat && (
        <ModalVlog
          vlog={vlogSelectat}
          user={user}
          token={token}
          onClose={() => setVlogSelectat(null)}
          onUpdateVlog={(vlogNou) => setVlogSelectat(vlogNou)}
        />
      )}
    </div>
  )
}