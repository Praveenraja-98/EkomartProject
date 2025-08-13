import React from 'react'
import './ProductList.css'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { HiOutlineShoppingCart } from "react-icons/hi";
import cimage1 from '../../../images/16.jpg.jpeg';
import cimage2 from '../../../images/20.jpg.jpeg';
import cimage3 from '../../../images/21.jpg.jpeg';
import cimage4 from '../../../images/19.jpg.jpeg';
import cimage5 from '../../../images/22.jpg.jpeg';
import cimage6 from '../../../images/23.jpg.jpeg';
import cimage7 from '../../../images/24.jpg.jpeg';
import cimage8 from '../../../images/25.jpg.jpeg';
import cimage9 from '../../../images/26.jpg.jpeg';
import cimage10 from '../../../images/01.jpg.jpeg';
import cimage11 from '../../../images/02.jpg.jpeg';
import cimage12 from '../../../images/04.jpg_2.jpeg';
import { useState } from 'react';


function ProductList() {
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

    const [count5,setCount5] = useState(1);
        const increement5 = () => setCount5 (prevCount => prevCount + 1);
        const decreement5  = () => {
            if (count5 > 1) {
                setCount5(prev => prev - 1);
            }
        };

    const [count6,setCount6] = useState(1);
        const increement6 = () => setCount6 (prevCount => prevCount + 1);
        const decreement6  = () => {
            if (count6 > 1) {
                setCount6(prev => prev - 1);
            }
        };

    const [count7,setCount7] = useState(1);
        const increement7 = () => setCount7 (prevCount => prevCount + 1);
        const decreement7  = () => {
            if (count7 > 1) {
                setCount7(prev => prev - 1);
            }
        };

    const [count8,setCount8] = useState(1);
        const increement8 = () => setCount8 (prevCount => prevCount + 1);
        const decreement8  = () => {
            if (count8 > 1) {
                setCount8(prev => prev - 1);
            }
        };

    const [count9,setCount9] = useState(1);
        const increement9 = () => setCount9 (prevCount => prevCount + 1);
        const decreement9  = () => {
            if (count9 > 1) {
                setCount9(prev => prev - 1);
            }
        };

    const [count10,setCount10] = useState(1);
        const increement10 = () => setCount10 (prevCount => prevCount + 1);
        const decreement10  = () => {
            if (count10 > 1) {
                setCount10(prev => prev - 1);
            }
        };

    const [count11,setCount11] = useState(1);
        const increement11 = () => setCount11 (prevCount => prevCount + 1);
        const decreement11  = () => {
            if (count11 > 1) {
                setCount11(prev => prev - 1);
            }
        };

    const [count12,setCount12] = useState(1);
        const increement12 = () => setCount12 (prevCount => prevCount + 1);
        const decreement12  = () => {
            if (count12 > 1) {
                setCount12(prev => prev - 1);
            }
        };

  return (
    <div className='product-list'>
        <div className = 'pl-top'>
            <div className='pl-left'>
                <h2>Weekly Best Selling Groceries</h2>
            </div>
            <div className='pl-right'>
                <ul>
                    <li><button>Frozen Foods</button></li>
                    <li><button>Diet Foods</button></li>
                    <li><button>Healthy Foods</button></li>
                    <li><button>Vitamin Items</button></li>
                </ul>
            </div>
       </div>
       <div className = 'pl-content'>
            <div className='card1'>
                <Card style={{ width: '18rem' }}>
                <Card.Img className = 'card-img' src={cimage1} />
                <Card.Body className='card-body'>
                <Card.Title className='card-title'> Profitable business makes your profit</Card.Title>
                <Card.Text className='card-text'>
                    <p>500g Pack</p>
                    <p><span>$29.00 $36.00</span></p>
                </Card.Text>
                <div className='card-bottom'>
                    <button onClick={decreement1}>-</button>
                    <p id="count1" className="count-show">{count1}</p>
                    <button onClick={increement1}>+</button>
                </div>
                <Button className='card-button'>Cart <HiOutlineShoppingCart/></Button>
                </Card.Body>
                </Card>
            </div>
            <div className='card2'>
                <Card style={{ width: '18rem' }}>
                <Card.Img src={cimage2} />
                <Card.Body className='card-body'>
                <Card.Title className='card-title'>Firebase business makes your profit</Card.Title>
                <Card.Text className='card-text'>
                    <p>500g Pack</p>
                    <p><span>$50.00 $36.00</span></p>
                </Card.Text>
                <div className='card-bottom'>
                    <button onClick={decreement2}>-</button>
                    <p id="count2" className="count-show">{count2}</p>
                    <button onClick={increement2}>+</button>
                </div>
                <Button className='card-button'>Cart <HiOutlineShoppingCart/></Button>
                </Card.Body>
                </Card>
            </div>
            <div className='card3'>
                <Card style={{ width: '18rem' }}>
                <Card.Img src={cimage3} />
                <Card.Body className='card-body'>
                <Card.Title className='card-title'>Netlyfy business makes your profit</Card.Title>
                <Card.Text className='card-text'>
                    <p>500g Pack</p>
                    <p><span>$19.00 $36.00</span></p>
                </Card.Text>
                <div className='card-bottom'>
                    <button onClick={decreement3}>-</button>
                    <p id="count3" className="count-show">{count3}</p>
                    <button onClick={increement3}>+</button>
                </div>
                <Button className='card-button'>Cart <HiOutlineShoppingCart/></Button>
                </Card.Body>
                </Card>
            </div>
            <div className='card4'>
                <Card style={{ width: '18rem' }}>
                <Card.Img src={cimage4} />
                <Card.Body className='card-body'>
                <Card.Title className='card-title'>Profitable business makes your profit</Card.Title>
                <Card.Text className='card-text'>
                    <p>500g Pack</p>
                    <p><span>$30.00 $36.00</span></p>
                </Card.Text>
                <div className='card-bottom'>
                    <button onClick={decreement4}>-</button>
                    <p id="count4" className="count-show">{count4}</p>
                    <button onClick={increement4}>+</button>
                </div>
                <Button className='card-button'>Cart <HiOutlineShoppingCart/></Button>
                </Card.Body>
                </Card>
            </div>
            <div className='card5'>
                <Card style={{ width: '18rem' }}>
                <Card.Img src={cimage5} />
                <Card.Body className='card-body'>
                <Card.Title className='card-title'> Profitable business makes your profit</Card.Title>
                <Card.Text className='card-text'>
                    <p>500g Pack</p>
                    <p><span>$16.00 $36.00</span></p>
                </Card.Text>
                <div className='card-bottom'>
                    <button onClick={decreement5}>-</button>
                    <p id="count5" className="count-show">{count5}</p>
                    <button onClick={increement5}>+</button>
                </div>
                <Button className='card-button'>Cart <HiOutlineShoppingCart/></Button>
                </Card.Body>
                </Card>
            </div>
            <div className='card6'>
                <Card style={{ width: '18rem' }}>
                <Card.Img src={cimage6} />
                <Card.Body className='card-body'>
                <Card.Title className='card-title'> Profitable business makes your profit</Card.Title>
                <Card.Text className='card-text'>
                    <p>500g Pack</p>
                    <p><span>$29.00 $36.00</span></p>
                </Card.Text>
                <div className='card-bottom'>
                    <button onClick={decreement6}>-</button>
                    <p id="count6" className="count-show">{count6}</p>
                    <button onClick={increement6}>+</button>
                </div>
                <Button className='card-button'>Cart <HiOutlineShoppingCart/></Button>
                </Card.Body>
                </Card>
            </div>
            <div className='card7'>
                <Card style={{ width: '18rem' }}>
                <Card.Img src={cimage7} />
                <Card.Body className='card-body'>
                <Card.Title className='card-title'> Profitable business makes your profit</Card.Title>
                <Card.Text className='card-text'>
                    <p>500g Pack</p>
                    <p><span>$29.00 $36.00</span></p>
                </Card.Text>
                <div className='card-bottom'>
                    <button onClick={decreement7}>-</button>
                    <p id="count7" className="count-show">{count7}</p>
                    <button onClick={increement7}>+</button>
                </div>
                <Button className='card-button'>Cart <HiOutlineShoppingCart/></Button>
                </Card.Body>
                </Card>
            </div>
            <div className='card8'>
                <Card style={{ width: '18rem' }}>
                <Card.Img src={cimage8} />
                <Card.Body className='card-body'>
                <Card.Title className='card-title'> Profitable business makes your profit</Card.Title>
                <Card.Text className='card-text'>
                    <p>500g Pack</p>
                    <p><span>$29.00 $36.00</span></p>
                </Card.Text>
                <div className='card-bottom'>
                    <button onClick={decreement8}>-</button>
                    <p id="count8" className="count-show">{count8}</p>
                    <button onClick={increement8}>+</button>
                </div>
                <Button className='card-button'>Cart <HiOutlineShoppingCart/></Button>
                </Card.Body>
                </Card>
            </div>
            <div className='card9'>
                <Card style={{ width: '18rem' }}>
                <Card.Img src={cimage9} />
                <Card.Body className='card-body'>
                <Card.Title className='card-title'>Profitable business makes your profit</Card.Title>
                <Card.Text className='card-text'>
                    <p>500g Pack</p>
                    <p><span>$29.00 $36.00</span></p>
                </Card.Text>
                <div className='card-bottom'>
                    <button onClick={decreement9}>-</button>
                    <p id="count9" className="count-show">{count9}</p>
                    <button onClick={increement9}>+</button>
                </div>
                <Button className='card-button'>Cart <HiOutlineShoppingCart/></Button>
                </Card.Body>
                </Card>
            </div>
            <div className='card10'>
                <Card style={{ width: '18rem' }}>
                <Card.Img src={cimage10} />
                <Card.Body className='card-body'>
                <Card.Title className='card-title'> Profitable business makes your profit</Card.Title>
                <Card.Text className='card-text'>
                    <p>500g Pack</p>
                    <p><span>$29.00 $36.00</span></p>
                </Card.Text>
                <div className='card-bottom'>
                    <button onClick={decreement10}>-</button>
                    <p id="count10" className="count-show">{count10}</p>
                    <button onClick={increement10}>+</button>
                </div>
                <Button className='card-button'>Cart <HiOutlineShoppingCart/></Button>
                </Card.Body>
                </Card>
            </div>
            <div className='card11'>
                <Card style={{ width: '18rem' }}>
                <Card.Img src={cimage11} />
                <Card.Body className='card-body'>
                <Card.Title className='card-title'> Profitable business makes your profit</Card.Title>
                <Card.Text className='card-text'>
                    <p>500g Pack</p>
                    <p><span>$29.00 $36.00</span></p>
                </Card.Text>
                <div className='card-bottom'>
                    <button onClick={decreement11}>-</button>
                    <p id="count11" className="count-show">{count11}</p>
                    <button onClick={increement11}>+</button>
                </div>
                <Button className='card-button'>Cart <HiOutlineShoppingCart/></Button>
                </Card.Body>
                </Card>
            </div>
            <div className='card12'>
                <Card style={{ width: '18rem' }}>
                <Card.Img src={cimage12} />
                <Card.Body className='card-body'>
                <Card.Title className='card-title'> Profitable business makes your profit</Card.Title>
                <Card.Text className='card-text'>
                    <p>500g Pack</p>
                    <p><span>$29.00 $36.00</span></p>
                </Card.Text>
                <div className='card-bottom'>
                    <button onClick={decreement12}>-</button>
                    <p id="count12" className="count-show">{count12}</p>
                    <button onClick={increement12}>+</button>
                </div>
                <Button className='card-button'>Cart <HiOutlineShoppingCart/></Button>
                </Card.Body>
                </Card>
            </div>
       </div>
    </div>
  )
}

export default ProductList
