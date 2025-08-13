import React from 'react'
import './Navbar.css'

import {Link} from 'react-router-dom'

function Navbar() {
  return (
    <div className='navbar-menu'>
        <nav>
            <Link className='nav-link' to='/'>Home</Link>
            <Link className='nav-link' to='/Product'>Product</Link>
            <Link className='nav-link' to='/Checkout'>Checkout</Link>
            <Link className='nav-link' to='/Contact'>Contact</Link>
        </nav>
    </div>
  )
}

export default Navbar
