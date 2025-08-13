import React from 'react'
import './FooterBottom.css'
import img1 from '../../../images/02.png';
import img2 from '../../../images/03.png';

function FooterBottom() {
  return (
    <div className='footer-bottom'>
        <div className ='fb-left'>
            <p>Copyright 2025 <span>©Ekomart.</span> All rights reserved.</p>
        </div>
        <div className ='fb-right'>
            <p>Download App </p>
            <img src={img1}></img>
            <img src={img2}></img>
        </div>
      
    </div>
  )
}

export default FooterBottom
