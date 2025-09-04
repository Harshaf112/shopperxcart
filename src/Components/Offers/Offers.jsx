import React from 'react'
import './Offers.css'
import exlusive_image from '../Assets/exclusive_image.png'

const Offers = () => {
    return(
    <div className='offers'>
        <div className="offer-left">
            <h1 className='h1'>Exclusive</h1>
            <h1 className='h1'>Offers For You</h1>
            <p className='p'>ONLY ON BEST SELLERS PRODUCTS</p>
            <button className='btn'>Check Now</button>
        </div>
        <div className="offers-right">
            <img src={exlusive_image} alt="" />
        </div>
    </div>
)}

export default Offers
