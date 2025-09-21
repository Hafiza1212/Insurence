import React from 'react'
const BlackPage = () => {
  return (

    <div className='h-[400px] w-[2000px] bg-[#313131] text-white mt-[100px]'  >
        <div className='text-white font-bold text-3xl w-[650px]     h-[120px] ml-[400px] pt-[100px]'>Ready To Get Insured? Submit Your Request 
And Hear Back As Soon As Tomorrow </div>

<form className='pt-[80px] pl-[450px]'>
  
   <label className='pt-[100px] font-bold' for="email">Enter your email:

   </label>
    <input className='bg-white h-[40px] w-[300px] text-black' type="email" id="email" name="email"   placeholder="enter your email" ></input>
<button className='h-[50px] w-[100px] bg-green-600 rounded-3xl 
  '>submit</button>

</form>
<div className='w-[455px] h-[255px] pt-[25px] ml-[450px]'>
    Get a response tomorrow if you submit by 9pm today. If we received after 9pm will get a reponse the following day.
</div>

</div>

 )
}

export default BlackPage




    
  


