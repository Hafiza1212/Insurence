import React from 'react'
import ServiceCard from './ServiceCard'
import Flex from './Flex'
import car from '../assets/car.png'
import House from '../assets/House.png'
import hand from '../assets/hand.png'


const MyService = () => {
  return (
   
    
    <div className='flex justify-center  mt-[50px]'>
  
      
    <ServiceCard
    ImgSrc={House}
    heading="Home insurance"
    para ="Home insurance is a type of insurance policy that provides cover for your home"
   />
  
    
   
    
    <ServiceCard
    ImgSrc={car}
    heading="Life Insurance"
    para ="Helping you bridge gaps in your
health care coverage during
times of transition"

   />
    
    

   
    <ServiceCard
    ImgSrc={hand}
    heading="Car Insurance"
    para ="Car insurance is a type of 
insurance policy that provides
cover for your car."
   />
   



</div>

  )
}

export default MyService