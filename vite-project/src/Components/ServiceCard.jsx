import React from 'react'


const ServiceCard = ({ImgSrc,heading,para,className}) => {
  return (
   
        <div className={`  w-[350px] h-[350px] text-center rounded-[10px] shadow-[0px_0px_20px rgba(0,0,0,0,1)] ${className}`}          >
       <img className='h-[100px] w-[100px] ml-[70px]' src={ImgSrc}/>
        <h2 className='text-[25px] font-bold w-[220px] h-[32px]'>{heading}</h2>
        <p className='w-[300px] h-[94px] Pl-[-100px] pt-[10px]'>{para}</p>
      
       <a className='font-bold mr-[200px] pt-[2px]'>Learn more</a>
    </div>
    
    
  )
}

export default ServiceCard