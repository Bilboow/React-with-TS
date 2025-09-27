import type { FC } from "react"

interface ButtonShape{
    lable:string,
    handleClick:()=>void,
    disable:boolean
};

const Button :FC<ButtonShape>= ({lable,handleClick,disable}) => {
  return (
    <div>
        <h2>{lable}</h2>
        <button onClick={handleClick}>Button</button>
        <p>{disable}</p>
    </div>
  )
}

export default Button