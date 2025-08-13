import React from 'react';
import TopHeader from './TopHeader/TopHeader';
import BottomHeader from './BottomHeader/BottomHeader';
import Logo from './Logo/Logo';
import Navbar from '../Navbar/Navbar';
import SliderSec from '../Home/SliderSec/SliderSec';
import Expenses from './Expenses/Expenses';
import DiscountSec from './DiscountSec/DicscountSec';
import DiscountCardSec from './DiscountCardSec/DiscountCardSec';
import AboutSec from './AboutSec/AboutSec';
import FooterTop from './FooterTop/FooterTop';
import FooterBottom from './FooterBottom/FooterBottom';
import ProductList from './ProductList/ProductList';

function Home() {
  return (
    <div>
        <TopHeader></TopHeader>
        <BottomHeader></BottomHeader>
        <Logo></Logo>
        <Navbar></Navbar>
        <SliderSec></SliderSec>
        <Expenses></Expenses>
        <ProductList></ProductList>
        <DiscountSec></DiscountSec>
        <DiscountCardSec></DiscountCardSec>
        <AboutSec></AboutSec>
        <FooterTop></FooterTop>
        <FooterBottom></FooterBottom>
    </div>
  )
}

export default Home
