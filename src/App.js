import React, {useState} from 'react'
import Navbar from './components/Navbar';
import About from './components/About';
import Text from './components/Text';
import Alert from './components/Alert';
// import Change from './components/Change';
import{
  BrowserRouter as Router,
  Routes,
  Route,
 } from "react-router-dom";

export default function App() {
  const [mode,setMode] = useState("light");
  const toggle = ()=>{
    if(mode === "light"){
      setMode("dark")
      document.body.style.backgroundColor="#0a0f41"
      showAlert("Dark Mode is Enable","success")
      document.title = 'TextUtils - Dark Mode';
      setTimeout(() =>{
        document.title = 'TextUtils';
      },3000)
    }
    else{
      setMode("light")
      document.body.style.backgroundColor="white"
      showAlert("light Mode is Enable","success")
      document.title = 'TextUtils - light Mode'; 
      setTimeout(() =>{
        document.title = 'TextUtils'
      },3000)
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
      <Router>
        <div>
          <Navbar title="TextUtils" info="Home" tag="About" mode={mode} toggle={toggle}/>
        </div>
        <div>
          <Alert alert={alert}/>
        </div>
          {/* <Change mode={mode}/> */}
        <div className='container'>
          <Routes>
            <Route exact path='/about' element={<About />} />
            
            <Route exact path='/' element={<Text heading="Enter your text here" showAlert={showAlert} className="my-4"  mode={mode} />} />
          </Routes>
        </div>
      </Router>
    </>

  )
}
  
            
          
      



