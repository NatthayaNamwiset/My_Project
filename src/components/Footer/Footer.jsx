import React from 'react'
import './Footer.css'
import { FacebookRounded, Instagram } from '@mui/icons-material';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <div className='footer'>
        <div>
            {/*Grid Layout*/}
            <div className="grid">
                <div className="company-info">
                    <h3>Artistry</h3>
                    <p>
                    Discover and shop premium artworks from talented creators worldwide. 
                    We bring art closer to your heart.
                    </p>
                    <div className="social-media">
                        <a href=""><FacebookRounded/></a>
                        <a href=""><Instagram/></a>
                    </div>
                </div>

                <div className="quick-link">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href='#main' >Home</a></li>
                        <li><Link to="/gallery">Gallery</Link></li>
                        <li><a href='#new-arrivals'>New Arrivals</a></li>
                        <li><a href='#best-seller'>Best Sellers</a></li>
                    </ul>
                </div>

                <div className="customer-service">
                    <h4>Customer Service</h4>
                    <ul>
                        <li><a >Shipping Info</a></li>
                        <li><a >FAQ</a></li>
                        <li><a>Supports</a></li>
                    </ul>
                </div>

                <div className="contact">
                    <h4>ConTact Us</h4>
                    <p>Gallery Art</p>
                    <p>+00 000 0000</p>
                    <p>@Email</p>
                    <div className="payment">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png" alt="" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png" alt="MasterCard"  />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/a/a4/Paypal_2014_logo.png" alt="PayPal"  />
                    </div>
                </div>
            </div>
        </div>
      
    </div>
  )
}

export default Footer
