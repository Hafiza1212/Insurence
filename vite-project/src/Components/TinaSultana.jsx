import React from 'react'


const TinaSultana = ({Imag,hlo,line}) => {
  return (
     <div >
        <img className='h-[100px] w-[100px] ml-[70px]' src={Imag}/>
        <h2 className='text-[25px] font-bold w-[220px] h-[32px]'>{hlo}</h2>
        <p className='w-[300px] h-[94px]  Pl-[-100px] pt-[100px]'>{line}</p>
      
    </div>
  )
}

export default TinaSultana