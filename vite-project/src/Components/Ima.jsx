import React from 'react'
import one from "../assets/one.png"
import two from "../assets/two.png"
import three from "../assets/three.png"




const Ima = () => {
  return (
    <div className='flex justify-between'>
        
  <img className='w-[370px] h-[460px]' src={one}/>
  
  <img className='w-[370px] h-[232px]' src={two}/>
  <img src={three}/>
  


    </div>
  )
}

export default Ima