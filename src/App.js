import React, {useState} from 'react'
import Navbar from './components/Navbar';
// import About from './components/About';
import Text from './components/Text';
import Alert from './components/Alert';
// import Change from './components/Change';

export default function App() {
  const [mode,setMode] = useState("light");
  const toggle = ()=>{
    if(mode === "light"){
      setMode("dark")
      document.body.style.backgroundColor="#0a0f41"
      showAlert("Dark Mode is Enable","success")
    }
    else{
      setMode("light")
      document.body.style.backgroundColor="white"
      showAlert("light Mode is Enable","success")
    }
  }
  const [alert,setAlert] = useState(null);
 const showAlert = (message, type) => {
  setAlert({
    msg: message,
    type: type
  });

  setTimeout(() => {
    setAlert(null);
  },3000);
}
  return (
    <>
      <div>
        <Navbar title="TextUtils" info="Text" tag="About" mode={mode} toggle={toggle}/>
      </div>
      <div>
        <Alert alert={alert}/>
      </div>
        {/* <Change mode={mode}/> */}
      <div className='container'>
        <Text heading="Enter your text here" showAlert={showAlert} className="my-4"  mode={mode}/>
      </div>
      
      {/* <div className='container'>
        <About/>
      </div> */}
      {/* <div className='mx-3'>
      <Test/>
      </div> */}
    </>

  )
}
  
      



