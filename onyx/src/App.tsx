import './App.css'
import WebInicio from './Components/Inicio/WebInicio'
import Navbar from './Components/NavbarFooter/Navbar'
function App() {

  return (
    <>
    <div className="flex w-full flex-col">
    <Navbar></Navbar>
    <WebInicio></WebInicio>
    </div>
    
    </>
  )
}

export default App
