import React from 'react'
import NewsmartCard from './NewsmartCard'
import tara from '../assets/tara.png'
import boy from '../assets/boy.png'
import girl from '../assets/girl.png'
import model from '../assets/model.png'

 const Hafizasultana = () => {
  return (
    <div className='flex gap-[100px] justify-center'>
       <NewsmartCard
       pic={tara}
       p="I received great customer service from the specialists who helped me. I would recommend to anyone who wants quality."
       pict={girl}
       />


       <NewsmartCard
       pic={tara}
       p="I received great customer service from the specialists who helped me. I would recommend to anyone who wants quality."
       pict={boy}

       />
 <NewsmartCard
       pic={tara}
       p="I received great customer service from the specialists who helped me. I would recommend to anyone who wants quality."
       pict={model}

       />



    </div>
  )
}
export default Hafizasultana