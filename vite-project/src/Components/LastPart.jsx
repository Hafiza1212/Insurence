import React from 'react'
import pic from '../assets/pic.png'
import bird from '../assets/bird.png'
const LastPart = () => {
  return (
    <div className='h-[600px] w-[1400px]  justify-center pl-[150px] pt-[100px] bg-amber-50'>
    
    <div className='ml-[-100px]'>
      <img className='w-[208px] h-[40px]'   src={pic}/>
      <div className='w-[263px] h-[54px]'>Pacific Corp.
Build a modern and creative website with crealand
google
twitter
instagram
linkedin</div>
      <img className='pt-[50px]' src={bird}/>
    </div>

    <div className='flex justify-center gap-[100px] mt-[-180px]'>
         <ul>
         <li className='font-bold'>Product</li>
         <li>Landingpage</li>
         <li>Features</li>
         <li>Documentation</li>
         <li>Referral Program</li>
         <li>Pricing</li>

         </ul>

         <ul>
           <li className='font-bold'>Services</li>
           <li>Documentation</li>
           <li>Design</li>
           <li>Themes</li>
           <li>Illustrations</li>
           <li>UI Kit</li> 

         </ul>
          <ul>
            <li className='font-bold'>Company</li>
            <li>About</li>
            <li>Privacy Policy</li>
            <li>Careers</li>
            <li>Terms</li>
        </ul>

          <ul>
               <li className='font-bold'>More</li>
               <li>Documentation</li>
                <li>License</li>
                 <li>Changelog</li>



          </ul>






    </div>
</div>
  )
}

export default LastPart