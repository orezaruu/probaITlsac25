import "./Home.css"
import logoIT from "../../assets/logoIT.svg"

export default function Home({ user, changePage }) {
  return (
    <div className="home-container">
      <div className="hero-box" onClick={() => changePage("vlogs")}>
        <img src={logoIT} alt="Logo IT" width="130" height="130" />
        <h1 className="hero-title">VLOGS</h1>
      </div>

      <div className="welcome-banner">
        {user
          ? "Ai intrat in cont! Hatz cu vlog"
          : "Bine ai venit la platforma de vloguri a departamentului de IT!"}
      </div>

      <div className="home-actions">
        <button className="btn-dark" onClick={() => changePage("vlogs")}>
          Vezi Vlogurile
        </button>
        {!user && (
          <button className="btn-dark" onClick={() => changePage("register")}>
            Creeaza cont
          </button>
        )}
      </div>
    </div>
  )
}