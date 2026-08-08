import React from 'react'

const Btn = ({className,children}) => {
  return (
    <div>
      <button className = {`${className}`} >{children}</button>  
    </div>
  );
}

export default Btn
