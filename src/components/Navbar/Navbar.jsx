import React from 'react'
import { NavLink } from 'react-router-dom';

import './Navbar.css'
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';



const Navbar = () => {
  return (
    <div className='navbar'>
        <nav>
            <NavLink style={{textDecoration:'none', color:'#000000ff'}} to='/'><h2 className='logo'>
                ArtWork</h2>
            </NavLink>
            
            <ul className='nav-left'>
                <li ><NavLink className={({isActive})=> isActive ? 'nav-link active' : 'nav-link'} to='/gallery'>Gallery</NavLink></li>
                <li ><NavLink className='nav-link' to='/gallery'>About</NavLink></li>
                <li ><NavLink className='nav-link' to='/gallery'>Contact</NavLink></li>
            </ul>
        </nav>
        <nav>
            <div className='nav-right'>
                <div className='search-bar'>
                    <input type="text" placeholder='Search...' />
                    <button><SearchIcon className="icon-search" /></button>
                </div>
                <NavLink to='/cart'><button ><ShoppingCartIcon className='icon'/></button></NavLink>
                <div className="cart-count">0</div>
                <NavLink to='/login'><button ><AccountCircleIcon className='icon'/></button></NavLink>
            </div>
        </nav>
    </div>
  )
}

export default Navbar
