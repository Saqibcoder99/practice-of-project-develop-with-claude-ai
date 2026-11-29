import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ArrowRight, Github, Linkedin, MapPin } from 'lucide-react'
import { profile } from '../data/siteData.js'

export default function Hero() {
  const root = useRef(null)
  const [imgOk, setImgOk] = useState(true)

  useEffect(() => {
    const mm = gsap.matchMedia(root)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap
        .timeline({ defaults: { ease: 'power4.out' } })
        .from('.mask > span', { yPercent: 115, duration: 1.1, stagger: 0.12 })
        .from('.hero-fade', { y: 20, opacity: 0, duration: 0.7, stagger: 0.08 }, '-=0.7')
        .from('.hero-photo', { scale: 0.92, opacity: 0, duration: 0.9 }, '-=1.1')
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="top" className="hero" ref={root}>
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-role hero-fade">
            <span className="pulse" /> {profile.role}
          </p>
          <h1 className="hero-title" aria-label={profile.name}>
            <span className="mask" aria-hidden="true"><span>{profile.firstName}</span></span>
            <span className="mask" aria-hidden="true"><span>{profile.lastName}</span></span>
          </h1>
          <p className="hero-intro hero-fade">{profile.intro}</p>
          <div className="hero-actions hero-fade">
            <a className="btn btn-primary" href="#projects">View my projects <ArrowRight size={18} /></a>
            <a className="btn btn-ghost" href="#contact">Contact me</a>
          </div>
          <div className="socials hero-fade">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><Github size={20} /></a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><Linkedin size={20} /></a>
            <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="whatsapp-btn" >
              <i className="fa-brands fa-whatsapp "></i>
            </a>
          </div>
        </div>

        <div className="hero-photo">
          <div className="photo-ring">
            <div className="photo-frame">
              {imgOk ? (
                <img src={profile.image} alt={`Portrait of ${profile.name}`} onError={() => setImgOk(false)} width="420" height="520" />
              ) : (
                <span className="photo-initials" aria-hidden="true">SJ</span>
              )}
            </div>
          </div>
          <span className="chip chip-loc glass"><MapPin size={15} /> {profile.location}</span>
        </div>
      </div>
    </section>
  )
}
