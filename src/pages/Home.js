import React from 'react'
import '../styles/Home.css'
import { Link } from 'react-router-dom'
import BannerImage from '../assets/bg.jpeg'

function Home() {
  return (
   <div className="home" style={{backgroundImage:`url(${BannerImage})`}}>
    <div className="headerContainer">
      <h1 className="water-text">My Dream Cafe</h1>
      <p className="water-text">Serving love, one plate at a time</p>

      <Link to="/menu">
      <button className='orderbutton'>
         Order Now 👈🏻
      </button>
      </Link>
    </div>
   </div>
  )
}

export default Home
