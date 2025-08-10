import React from 'react'
import { NavLink } from 'react-router-dom';
import './Main.css'
import Button from '../UI/Button/Button';

const Main = () => {
  return (
    <div className='main' id='main'>
      <div className="main-left">
        <h1>Explore Art in Our Gallery</h1>
        <p>Discover the Beauty of Watercolor and Poster Art</p>
        <NavLink className='nav-link' to='/gallery'>
            <Button>Explore Art Gallery</Button>
        </NavLink>
        
      </div>
      <div className="main-right">
        <img src='https://www.victoryart.eu/Data/2735/UserFiles/2024/pages/shop_page/Shop-page-banner-_1__(1).webp' alt="banner" />
      </div>
    </div>
  )
}

export default Main
