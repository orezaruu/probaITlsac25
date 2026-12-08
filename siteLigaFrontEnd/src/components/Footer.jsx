import "./Footer.css"
import instaIcon from "../assets/instaIcon.svg"
import fbIcon from "../assets/fbIcon.svg"
import ytIcon from "../assets/ytIcon.svg"
import twitchIcon from "../assets/twitchIcon.svg"

export default function Footer() {
  return (
    <footer className="footer">
      <div className="social-links">
        <a href="https://instagram.com" target="_blank" rel="noreferrer">
          <img src={instaIcon} alt="Instagram" />
        </a>
        <a href="https://facebook.com" target="_blank" rel="noreferrer">
          <img src={fbIcon} alt="Facebook" />
        </a>
        <a href="https://youtube.com" target="_blank" rel="noreferrer">
          <img src={ytIcon} alt="YouTube" />
        </a>
        <a href="https://twitch.tv" target="_blank" rel="noreferrer">
          <img src={twitchIcon} alt="Twitch" />
        </a>
      </div>
      <p className="footer-text">
        Contact Departamentul IT: contact@vlog-it.ro | Liga AC
      </p>
    </footer>
  )
}