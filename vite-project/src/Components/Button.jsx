import React from 'react'


const Button = ({children}) => {
  return (
    <div>
<button className='ml-[1050px] mt-[-200px] h-[50px] w-[150px] bg-[#89D32A] rounded-[10px] text-white'
>{children}call now</button>
 
    </div>
  );
};

export default Button