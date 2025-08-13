import React from 'react'
import './DiscountCardSec.css'
import { FaCirclePlus } from "react-icons/fa6";

function DiscountCardSec() {
  return (
    <div className='discount-card-sec'>
      <div className = 'discount-card1'>
        <button>Weekend Discount</button>
        <h2>Drink Fresh Corn Juice
            <br/><span>Good Taste</span></h2>
        <p><FaCirclePlus className='icon-plus'></FaCirclePlus> Shop Now</p>
      </div>
      <div className = 'discount-card2'>
        <button>Weekend Discount</button>
        <h2>Organic Lemon
            <br/> Flavored <span>Banana Chips</span></h2>
        <p><FaCirclePlus className='icon-plus'></FaCirclePlus> Shop Now</p>
      </div>
      <div className = 'discount-card3'>
        <button>Weekend Discount</button>
        <h2>Nozes Pecanera
            <br/>Brasil <span>Chocolate Snacks</span></h2>
        <p><FaCirclePlus className='icon-plus'></FaCirclePlus> Shop Now</p>
      </div>
      <div className = 'discount-card4'>
        <button>Weekend Discount</button>
        <h2>Strawberry Water
            <br/>Drinks <span>Flavors Awesome</span></h2>
        <p><FaCirclePlus className='icon-plus'></FaCirclePlus> Shop Now</p>
      </div>
    </div>
  )
}

export default DiscountCardSec
