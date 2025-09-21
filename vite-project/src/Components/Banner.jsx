import React from 'react'
import Button from './Button'
import group from '../assets/group.png'
const Banner = () => {
  return (
    <container className='w-[800px]h-[2000px] '>
    <div className='flex justify-between ml-[100px]'>
    
    <div>
        <h1 className='text-[50px] h-[270px] w-[400px] pt-[70px] font-bold text-[#313131]
'>We Are Ready To Make Your New Life Happier.</h1>
        <p className='h-[72px] w-[550px] pt-[40px] ml-[-50px]'> We work with several leading insurance companies to secure insurance coverages tailored to meet your needs.</p>
        
        
    </div>
    
    
    <div className='mr-[0]'>
        <img src={group}/>
    </div>
    <div>
      

    </div>
    </div>
    </container>
  )
}

export default Banner
