import React,{useState} from 'react'
// import myImage from "./images/photo.jpg";

export default function About() {
    const [my_style,set_my_style]=useState({
        color: 'white',
        backgroundColor: 'black'        
        })
        const [btnText, setbtnText]= useState("Light Mode")
        const changeColor = () => {
            if(my_style.color === "white"){
                set_my_style({
                    color: "black",
                    backgroundColor: "white"


                })
                setbtnText("Dark Mode")
            }
            else{
                set_my_style({
                    color: "white",
                    backgroundColor:"black",
                    border: "1px solid white"

                })
                setbtnText("Light Mode")
            }
        }
    


  return (
    <> 
    <div>
        <div className='container' style={my_style}>
        <h2>About at</h2>
           <p>TextUtils is a simple and efficient text utility web application built with React. It helps users perform various text operations such as converting text to uppercase and lowercase, removing extra spaces, copying text, clearing text, and counting words and characters. The application also provides an estimated reading time for the entered text. TextUtils features a clean user interface with both light and dark modes, making it user-friendly and convenient for everyday text editing tasks.</p>
           
        <button type="button" className="btn btn-dark" onClick={changeColor}>{btnText}</button>
        </div>
    </div>
    </>
  )
}
