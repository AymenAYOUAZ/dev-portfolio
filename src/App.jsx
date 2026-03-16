import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  return (
    <div className="portfolio">
      <header>
        <h1>Aymen AYOUAZ</h1>
        <p>Étudiant en Bachelor Informatique | Paris</p>
      </header>

      <section id="projects">
        <h2>Mes Projets</h2>
        <div className="project-card">
          <h3>Jeu du Morpion</h3>
          <p>Développé en langage C</p>
          <h3>Chat SQL</h3>
          <p>Développé en php html css avec MySQL</p>
        </div>
      </section>
      <section className="experience-section">
  <h2>Expériences Professionnelles</h2>
  
  <div className="card">
    <h3>Serveur - Le Carré Dar Dyaf (Alger)</h3>
    <p><strong>2024 (1 an)</strong></p>
    <p>Service client dans un restaurant 4 étoiles, gestion du stress et travail en équipe.</p>
  </div>

  <div className="card" style={{  marginTop: '20px'  }} >
    <h3>E-commerce & Design (Algérie)</h3>
    <p><strong>2025</strong></p>
    <p>Conception de vêtements, gestion de publicités Facebook et vente en ligne.</p>
  </div>
</section>
    </div>
  )
}

export default App