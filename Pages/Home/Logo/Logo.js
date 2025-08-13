import React from 'react'
import './Logo.css'
import Logoimg from '../../../images/logo-01.svg'

function Logo() {
  return (
      <div className='logo-section'>
        <div className='logo'>
            <img src={Logoimg}></img>
        </div>
        <div className='middle-section'>
            <div className='categories'>
                <button><i class="fa fa-bars"></i>Categories</button>
            </div>
            <div className='search-bar'>
                <form>
                    <input type='text' value="search for products"></input>
                    <button>Search<i class='fa fa-search'></i></button>
                </form>
            </div>
        </div>
        <div className='right-section'>
            <ul>
                <li><button><i class='fa fa-user-o'></i>Accounts</button></li>
                <li><button><i class='fa fa-arrows-h'></i></button></li>
                <li><button><i class='fa fa-heart-o'></i>Wishlist</button></li>
                <li><button><i class='fa fa-shopping-cart'></i>cart</button></li>
            </ul>
        </div>
      </div>
  )
}

export default Logo
