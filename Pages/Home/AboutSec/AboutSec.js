import React from 'react'
import './AboutSec.css'
import { GiRotaryPhone } from "react-icons/gi";


function AboutSec() {
  return (
    <div className='about-sec'>
        <div className='about-company'>
            <h2>About Company</h2>
            <p><GiRotaryPhone className='phone-icon'></GiRotaryPhone> Have Question? Call Us 24/7
                <br></br><span>   +258 3692 2569</span></p>
            <p>Monday - Friday: 8:00am - 6:00pm</p>
            <p>Saturday: 8:00am - 6:00pm</p>
            <p>Sunday: Service Close</p>
        </div>
        <div className ='our-store'>
            <h2>Our Stores</h2>
            <ul>
                <li>Delivery Information</li>
                <li>Privacy Policy</li>
                <li>Terms & Conditions</li>
                <li>Support Center</li>
                <li>Careers</li>
            </ul>
        </div>
        <div className ='shop-categories'>
            <h2>Shop Categories</h2>
            <ul>
                <li>Contact Us</li>
                <li>Information</li>
                <li>About Us</li>
                <li>Careers</li>
                <li>Nest Stories</li>
            </ul>
        </div>
        <div className ='useful-links'>
            <h2>Useful Links</h2>
            <ul>
                <li>Cancellation & Returns</li>
                <li>Report Infringement</li>
                <li>Payments</li>
                <li>Shipping</li>
                <li>FAQ</li>
            </ul>
        </div>
        <div className ='our-new-letter'>
            <h2>Our News Letter</h2>
            <p>Subscribe to the mailing list to receive updates one
                <br></br>the new arrivals and other discounts</p>
            <form className='email-form'>
                <input type='text' value="Your Email Address"></input>
                <button>Subscribe</button>
            </form>
            <p>I would like to receive news and special offer</p>
        </div>
    </div>
  )
}

export default AboutSec
