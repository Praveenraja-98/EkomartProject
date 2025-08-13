import React from 'react'
import './DiscountSec.css'
import discountimg1 from '../../../images/16.jpg.jpeg'
import discountimg2 from '../../../images/21.jpg.jpeg'
import discountimg3 from '../../../images/20.jpg.jpeg'
import discountimg4 from '../../../images/19.jpg.jpeg'
import { HiOutlineShoppingCart } from "react-icons/hi";
import { useState } from 'react'

function DicscountSec() {
    const [count1,setCount1] = useState(1);
    const increement1 = () => setCount1 (prevCount => prevCount + 1);
    const decreement1  = () => {
        if (count1 > 1) {
            setCount1(prev => prev - 1);
        }
    };

    const [count2,setCount2] = useState(1);
    const increement2 = () => setCount2 (prevCount => prevCount + 1);
    const decreement2  = () => {
        if (count2 > 1) {
            setCount2(prev => prev - 1);
        }
    };

    const [count3,setCount3] = useState(1);
    const increement3 = () => setCount3 (prevCount => prevCount + 1);
    const decreement3  = () => {
        if (count3 > 1) {
            setCount3(prev => prev - 1);
        }
    };

    const [count4,setCount4] = useState(1);
    const increement4 = () => setCount4 (prevCount => prevCount + 1);
    const decreement4  = () => {
        if (count4 > 1) {
            setCount4(prev => prev - 1);
        }
    };

  return (
    <div className='discount-sec'>
        <div className='ds-top'>
            <h2>Products With Discounts</h2>
        </div>
        <div className='dis-content'>
            <div className='content-left'>
                <div className='l-top'>
                    <h4>Alpro Organic Falvoured <br/>Fresh Juice</h4>
                    <p>only</p>
                    <h3>$15.00</h3>
                </div>
                <div className='l-bottom'>
                    <h4>Tommy Fry CHICKEN</h4>
                    <p>only</p>
                    <h3>$15.00</h3>
                </div>
            </div>
            <div className ='content-middle'>
                <div className='m-top'>
                    <div className='t-left'>
                        <img src = {discountimg1} alt=''></img>
                    </div>
                    <div className='t-right'>
                        <div className='mr-top'>
                            <h2>Details Profitable business <br/> makes your profit</h2>
                            <p>500g pack</p>
                            <h4>$29.00 $36.00</h4>
                        </div>
                        <div className='mr-bottom'>
                            <div className='mrb-left'>
                                <button onClick={decreement1}>-</button>
                                <p id="count1" className="count-show">{count1}</p>
                                <button onClick={increement1}>+</button>
                            </div>
                            <div className='mrb-right'>
                                <button>Add <HiOutlineShoppingCart/></button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='m-bottom'>
                    <div className='t-left'>
                        <img src = {discountimg2} alt=''></img>
                    </div>
                    <div className='t-right'>
                        <div className='mr-top'>
                            <h2>Netlyfy business makes <br/>your profit</h2>
                            <p>500g pack</p>
                            <h4>$19.00 $36.00</h4>
                        </div>
                        <div className='mr-bottom'>
                            <div className='mrb-left'>
                                <button onClick={decreement2}>-</button>
                                <p id="count2" className="count-show">{count2}</p>
                                <button onClick={increement2}>+</button>
                            </div>
                            <div className='mrb-right'>
                                <button>Add <HiOutlineShoppingCart/></button>
                            </div>
                        </div>
                    </div>
                </div>
            </div> 
            <div className ='content-right'>
                <div className='m-top'>
                    <div className='t-left'>
                        <img src = {discountimg3} alt=''></img>
                    </div>
                    <div className='t-right'>
                        <div className='mr-top'>
                            <h2>Details Profitable business <br/> makes your profit</h2>
                            <p>500g pack</p>
                            <h4>$50.00 $36.00</h4>
                        </div>
                        <div className='mr-bottom'>
                            <div className='mrb-left'>
                                <button onClick={decreement3}>-</button>
                                <p id="count3" className="count-show">{count3}</p>
                                <button onClick={increement3}>+</button>
                            </div>
                            <div className='mrb-right'>
                                <button>Add <HiOutlineShoppingCart/></button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='m-bottom'>
                    <div className='t-left'>
                        <img src = {discountimg4} alt=''></img>
                    </div>
                    <div className='t-right'>
                        <div className='mr-top'>
                            <h2>Netlyfy business makes <br/>your profit</h2>
                            <p>500g pack</p>
                            <h4>$90.00 $36.00</h4>
                        </div>
                        <div className='mr-bottom'>
                            <div className='mrb-left'>
                                <button onClick={decreement4}>-</button>
                                <p id="count4" className="count-show">{count4}</p>
                                <button onClick={increement4}>+</button>
                            </div>
                            <div className='mrb-right'>
                                <button>Add <HiOutlineShoppingCart/></button>
                            </div>
                        </div>
                    </div>
                </div>
            </div> 
        </div>
    </div>
  )
}

export default DicscountSec
