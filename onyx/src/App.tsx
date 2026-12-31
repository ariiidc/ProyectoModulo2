import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import WebInicio from "./Components/Inicio/WebInicio";
import Navbar from "./Components/NavbarFooter/Navbar";
function App() {
  return (
      <BrowserRouter>
          <Navbar></Navbar>
          <Routes>
            <Route path="/" element={<WebInicio></WebInicio>}></Route>
          </Routes>

      </BrowserRouter>
  );
}

export default App;
