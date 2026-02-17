import React, { useState } from 'react'
import IMG from "../../assets/logo.png"
import "./Nav.css"

function Navbar() {
    const [MenuActive, setMenuActive] = useState(false)
  return (<>
    <nav  className='n1'>
        <img src={IMG} alt='logo'/>
        <button>Accueil</button>
        <button>Nos  solutions</button>
        <button>Trouver mon coach sportif</button>
        <button>Contacts</button>
        <button>Connexion</button>
    </nav>
   <nav  className='n2'>
   <button className='menu-icon' onClick={() => setMenuActive(!MenuActive)} > {MenuActive ? "✖" : "☰"}</button>
    <div className={MenuActive ? 'menu_burger_active' : "menu_burger"} >
    <img src={IMG} alt='logo'/>
    <button>Accueil</button>
    <button>Nos  solutions</button>
    <button>Trouver mon coach sportif</button>
    <button>Contacts</button>
    <button>Connexion</button>
    </div>
</nav>
    </>
  )
}

export default Navbar