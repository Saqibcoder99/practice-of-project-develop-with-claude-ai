import { ArrowUp, Github, Linkedin } from 'lucide-react'
import { profile } from '../data/siteData.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-name">{profile.name}</p>
          <p className="footer-role">{profile.role}</p>
        </div>
        <div className="socials">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><Github size={20} /></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><Linkedin size={20} /></a>
            <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="whatsapp-btn" >
              <i className="fa-brands fa-whatsapp "></i>
            </a>          
        </div>
        <button className="btn btn-ghost btn-sm" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <ArrowUp size={16} /> Back to top
        </button>
      </div>
      <p className="container copyright">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
    </footer>
  )
}
