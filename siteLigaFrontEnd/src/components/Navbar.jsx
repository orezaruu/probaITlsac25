import { useState } from "react"
import "./Navbar.css"
import logoITAlb from "../assets/logoITAlb.svg"

export default function Navbar({ page, changePage, user, handleLogout }) {
  const [menuOpen, setMenuOpen] = useState(false)

  function go(pagina) {
    changePage(pagina)
    setMenuOpen(false)
  }

  return (
    <header className="navbar">
      <button className="nav-logo" onClick={() => go("home")}>
        <span>Vlog</span>
        <img src={logoITAlb} alt="Logo IT" width="32" height="32" />
      </button>

      <nav className="nav-links">
        <button
          className={page === "vlogs" ? "nav-btn active" : "nav-btn"}
          onClick={() => go("vlogs")}
        >
          Search
        </button>

        {!user ? (
          <>
            <button
              className={page === "login" ? "nav-btn active" : "nav-btn"}
              onClick={() => go("login")}
            >
              Login
            </button>
            <button
              className={page === "register" ? "nav-btn active" : "nav-btn"}
              onClick={() => go("register")}
            >
              Register
            </button>
          </>
        ) : (
          <>
            <button
              className={page === "profile" ? "nav-btn active" : "nav-btn"}
              onClick={() => go("profile")}
            >
              Profil
            </button>
            <button className="nav-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </nav>

      <button
        className="mobile-menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>

      {menuOpen && (
        <div className="mobile-dropdown">
          {!user ? (
            <>
              <button onClick={() => go("login")}>Login</button>
              <button onClick={() => go("register")}>Register</button>
              <button onClick={() => go("vlogs")}>Search</button>
            </>
          ) : (
            <>
              <button onClick={() => go("profile")}>Profil</button>
              <button onClick={() => go("vlogs")}>Search</button>
              <button
                onClick={() => {
                  handleLogout()
                  setMenuOpen(false)
                }}
              >
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </header>
  )
}