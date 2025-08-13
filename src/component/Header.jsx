import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Header() {
  return (
    <>    
        <header>
            <nav className="navBar">
                <div className="navList">
                    <img className="logo" src="images/logo.png" alt=""/>
                    <NavLink to="/" className="navItem ">Home</NavLink>
                    <NavLink to="/about" className="navItem">About</NavLink>
                    <NavLink to="/gallery" className="navItem">Gallery</NavLink>
                    <NavLink to="/menu" className="navItem">Menu</NavLink>
                    
                    <NavLink to="/mycart" className="navItem">My Cart<i className="fa-solid fa-cart-shopping"></i></NavLink>
                    <NavLink to="#" className="navItem">Logout</NavLink>
                </div>            
            </nav>
        </header>
        
    
    </>
  )
}


