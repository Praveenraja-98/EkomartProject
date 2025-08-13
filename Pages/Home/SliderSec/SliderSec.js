import React from 'react'
import './SliderSec.css'
import Carousel from 'react-bootstrap/Carousel';
import Sliderimg1 from '../../../images/08.webp';
import Sliderimg2 from '../../../images/01.webp';
import Sliderimg3 from '../../../images/08.webp';
import { FaArrowRight } from "react-icons/fa6";


function SliderSec() {
  return (
    <div className="slider-sec">
      <Carousel data-bs-theme="dark">
      <Carousel.Item>
        <img
          className="d-block w-100"
          src= {Sliderimg1}
          alt="First slide"
        />
        <Carousel.Caption className='slider-content'>
          <h5>Get upto 30% off on your first $150 purchase</h5>
          <h2>Do not miss our Amazing <br></br>Grocery Deal</h2>
          <button>Shop now <FaArrowRight/></button>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src={Sliderimg2}
          alt="Second slide"
        />
        <Carousel.Caption className='slider-content'>
          <h5>Get upto 30% off on your first $150 purchase</h5>
          <h2>Do not miss our Amazing <br></br>Grocery Deal</h2>
          <button>Shop now <FaArrowRight /></button>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src={Sliderimg3}
          alt="Third slide"
        />
        <Carousel.Caption className='slider-content'>
          <h5>Get upto 30% off on your first $150 purchase</h5>
          <h2>Do not miss our Amazing <br></br>Grocery Deal</h2>
          <button>Shop now <FaArrowRight /></button>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
    </div>
  )
}

export default SliderSec
