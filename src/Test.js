import React, {useState} from 'react'

export default function Test() {
    const [myCar,setMyCar] = useState("Select car")
    const ChangeIt = (event)=>{
        setMyCar(event.target.value)
    }
  return (
    <>
    <div className='container'>
        <h2 className='my-4'>Find My Car</h2>
        <select onClick={ChangeIt}>
            <option>Volvo</option>
            <option>Toyota</option>
            <option>Wasvegon</option>
            <option>Skoda</option>
            <option>Jaguar</option>
        </select>
        <h3 className='my-4'>Selected Car:{myCar}</h3>
    </div>

    </>

  )
}
