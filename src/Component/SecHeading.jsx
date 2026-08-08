import React from 'react'

const SecHeading = ({heading,pera}) => {
  return (
    <div className='w-182 text-primary! mx-auto '>
      <h2 className='text-5xl font-bold text-center tracking-[-2px] '>{heading} </h2>
      <p className=' text-center tracking-[-0.2px] mt-6 px-4.5'> {pera} </p>
    </div>
  )
}

export default SecHeading
