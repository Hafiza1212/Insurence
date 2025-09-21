import React from 'react'

const NewsmartCard = ({pic,p,pict}) => {
  return (
    <div>
     <img className='h-[20px] w-[100px] ml-[70px]' src={pic}/>
     <p className='w-[300px] h-[94px]  Pl-[-100px] pt-[10px]'>{p}</p>
    <img className='h-[100px] w-[100px] ml-[70px]' src={pict}/>
    </div>
    
  )
}

export default NewsmartCard