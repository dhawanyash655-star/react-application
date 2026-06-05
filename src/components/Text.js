import React, {useState} from 'react'

export default function Text(props) {
  const handleUpClick = ()=>{
    console.log(state)
    let newText = state.toUpperCase();
    setState(newText)
   props.showAlert("Converted to Uppercase", "success");//UpperCase
  }
    const handleLoClick = ()=>{
    console.log(state)
    let newText = state.toLowerCase();
    setState(newText)
    props.showAlert("Converted to Lowercase", "success")//LowerCase
  }
     const handleCClick = ()=>{
    console.log(state)
    let newText ='';
    setState(newText)
    props.showAlert("Cleared text","success")//Clear Text
  }
  const handleClearSpace = () => {
  let newText = state.split(/[ ]+/);
  setState(newText.join(" "));
  props.showAlert("Cleared Space","success");//Clear Spacing
}
  const handleItalic = (state)=>{
    if(fontStyle === "normal"){
      setFontStyle("italic");
      props.showAlert("Italic FontStyle","success")
    }
    else{
      setFontStyle("normal");
       props.showAlert("Normal FontStyle","success")
    }
  }
  const handleOn = (event)=>{
    setState(event.target.value)
  }
  
  const [state, setState] = useState("Enter The Text Here");
  const [fontStyle,setFontStyle] = useState("normal")
 
  
  return (
    <>
    <div >
        <h2 className='my-4' style={{ color: props.mode === 'dark' ? 'white' : 'black' }}>{props.heading}</h2>
        <div className="mb-3">
        <textarea className="form-control" id="myBox" rows="20" value={state} onChange={handleOn} style={{backgroundColor:props.mode === 'dark'?'gray':'white', color:props.mode === 'dark' ? 'white' : 'black', fontStyle:fontStyle }}></textarea>
        </div>
        <button  className="btn btn-primary mx-2" onClick={handleUpClick}>UpperCase</button>
        <button  className="btn btn-primary mx-2" onClick={handleLoClick}>LowerCase</button>
        <button  className="btn btn-primary mx-2" onClick={handleCClick}>Clear text</button>
        <button  className="btn btn-primary mx-2" onClick={handleClearSpace}>Clear space</button>
        <button  className="btn btn-primary mx-2" onClick={handleItalic}>Italic Style</button>
    </div>
        <div className='container my-5'  style={{ color: props.mode === 'dark' ? 'white' : '#05082c' }} >
        <h3>Your Text Info</h3>
       <p>
        {state.split(/\s+/).filter((element) => element.length !== 0).length} - Word and {state.length} - Character
        <br/>
        
         Read minut per Word - {0.008 * state.split(/\s+/).filter((word) => word.length !==0).length}
       
      </p>
        <h3>Preview</h3>
        <p>{state.length>0?state:"Enter your text in text box to Previewing here."}</p>
        </div>
    </>
  )
}
