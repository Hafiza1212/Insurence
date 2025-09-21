import React from 'react'
import TinaSultana from './TinaSultana'
import star from '../assets/star.png'
import money from '../assets/money.png'
import right from '../assets/right.png'



const ServiceTwo = () => {
  return (
    
    <div className='flex justify-center gap-[100px] h-[500px]  mt-[50px]'>

<TinaSultana
       Imag={star}
       hlo="We are unbiased"
       line="Our online tools help you decide what
product is best for you. We’re here to insurance plan you choose."
    />    

<TinaSultana
       Imag={money}
       hlo="We have the best price"
       line="Our insurance plans offers are priced the same everywhere else. We just make them easier for you to find"
    />    

<TinaSultana
       Imag={right}
       hlo="Were your insurance advocate"
       line="We will deal with the insurance
companies for you, even after you ve bought your plan."
    />    
</div>

  )
}

export default ServiceTwo