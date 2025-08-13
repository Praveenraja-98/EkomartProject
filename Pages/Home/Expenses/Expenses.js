import React from 'react'
import './Expenses.css'

function Expenses() {
  return (
    <div className='expenses'>
        <div className='expenses-card'>
            <div className='card-left'>
                <h2>$</h2>
            </div>
            <div className='card-right'>
                <h2>Wide Assortment</h2>
                <p>Orders $50 or more</p>
            </div>
        </div>
        <div className='expenses-card'>
            <div className='card-left'>
                <h2>$</h2>
            </div>
            <div className='card-right'>
                <h2>Easy Return Policy</h2>
                <p>Orders $50 or more</p>
            </div>
        </div>
        <div className='expenses-card'>
            <div className='card-left'>
                <h2>$</h2>
            </div>
            <div className='card-right'>
                <h2>Best Price & Offer</h2>
                <p>Orders $50 or more</p>
            </div>
        </div>
        <div className='expenses-card'>
            <div className='card-left'>
                <h2>$</h2>
            </div>
            <div className='card-right'>
                <h2>Support 24/7</h2>
                <p>Orders $50 or more</p>
            </div>
        </div>
        <div className='expenses-card'>
            <div className='card-left'>
                <h2>$</h2>
            </div>
            <div className='card-right'>
                <h2>Best Prices & Offers</h2>
                <p>Orders $50 or more</p>
            </div>
        </div>
    </div>
  )
}

export default Expenses
