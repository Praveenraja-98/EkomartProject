import React from 'react'
import './FooterTop.css'
import { FaWhatsapp } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import cardimage from '../../../images/01.png';

function FooterTop() {
  return (
    <div className='footer-top'>
        <div className = 'ft-left'>
            <ul>
                <li>Follow us:</li>
                <li><FaFacebook /></li>
                <li><FaTwitter /></li>
                <li><FaYoutube /></li>
                <li><FaWhatsapp /></li>
                <li><FaInstagram /></li>
            </ul>
        </div>
        <div className='ft-right'>
                <p>Payment Accepts:</p>
                <img src={cardimage}></img>
        </div>
    </div>
  )
}

export default FooterTop
