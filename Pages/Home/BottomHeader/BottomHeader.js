import React from 'react'
import './BottomHeader.css'

function BottomHeader() {
  return (
      <div className = 'bottom-header'>
        <div className ='bottom-header-left'>
            <ul>
                <li>About us</li>
                <li>My Account</li>
                <li>Wishlist</li>
                <li><span>We deliver to your everyday from 7:00 to 22:00</span></li>
            </ul>
        </div>
        <div className='bottom-header-right'>
          <div className='right1'>
            <ul>
                <li className='language'>English<i class="fa fa-angle-down"></i>
                <ul className='dropdown'>
                    <li><a href="#">Tamil</a></li>
                    <li><a href="#">Hindi</a></li>
                    <li><a href="#">Telugu</a></li>
                </ul></li>
            </ul>
          </div>
          <div className='right2'>
            <ul>
                <li className='currency'>USD<i class="fa fa-angle-down"></i>
                <ul className='dropdown2'>
                    <li><a href="#">Euro</a></li>
                    <li><a href="#">Rupee</a></li>
                    <li><a href="#">Rubol</a></li>
                </ul></li>
              </ul>
          </div>
          <div className='right3'>   
            <h4>Track Order</h4>
          </div>
        </div>
      </div>
  )
}

export default BottomHeader
