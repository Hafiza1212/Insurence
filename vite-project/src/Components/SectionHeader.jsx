import React from 'react'
import OurServices from './OurServices'
import Testimonial from './Testimonial'
const SectionHeader = ({title,head,pera}) => {
  return (
    
    <div className={`mx-auto text-center $ {className} `} >
      <h5 className='!text-green-400 font-bold'>{title} </h5>
      <h2 className='font-bold text-[40px]'>{head}</h2>
      <p className='pl-[300px] h-[70px] w-[1002px]'>{pera}</p>
    </div>
    
  )
}

export default SectionHeader