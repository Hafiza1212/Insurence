import React from 'react'
import my from '../assets/my.png'
import text from '../assets/text.png'


const MyBanner = () => {
  return (
    
   <div>
        <div className='h-[500px] w-[1300px]  mt-[10px] ml-[100px]'>
            <img  src= {my}/>
      </div>
       <div className=' mt-[-450px] ml-[150px]'>
        
           <img src= {text}/>
      </div>
 
   </div>
   
  )
}

export default MyBanner
