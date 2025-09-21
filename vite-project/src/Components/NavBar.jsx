import React from 'react'
import pic from "../assets/pic.png"
import Button from './Button'


const NavBar = () => {
  return (
    <>
    <nav>
    
   <div className='flex mt-[50px] ml-[100px]'>
      
         <div>
           <img src={pic}/>

         </div>
         <div>
          <ul className='flex gap-[40px] ml-[100px]'>
             <li>home</li>
             <li>pages</li>
             <li>services</li>
             <li>portfolio</li>
             <li>blog</li>
             <li>contact us</li> 


          </ul>
    </div>
   <div>
<div>
 
</div>

   </div>
 
  </div>

</nav>
</>
  )
}

export default NavBar