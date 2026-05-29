import React, {useState} from 'react'

export default function Change(props) {
  const [color,setColor] = useState('white')
    const colorChange = (newColor)=>{
      setColor(newColor)
        document.body.style.backgroundColor = newColor;
        if( newColor === 'red'||
            newColor === 'green'||
            newColor === 'lightBlue'
        ){
           document.body.style.color = 'black';
        }
        else{
          document.body.style.color = 'white';
        }
      }
      
   
  return (

    <div>
        <button className='btn btn-danger mx-2' onClick={() => colorChange("red")}>Red</button>
        <button className='btn btn-success mx-2' onClick={() => colorChange("green")}>Green</button> 
        <button className='btn btn-secondary mx-2' onClick={() => colorChange("gray")}>Gray</button>
        <button className='btn btn-info mx-2' onClick={() => colorChange("lightBlue")}>Light Blue</button>
        <button className='btn btn-dark mx-2' onClick={() => colorChange("purple")}>Dark</button>
    </div>
  )
}
