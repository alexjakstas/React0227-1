import './App.css'

import {BrowserRouter, Routes, Route} from "react-router-dom"
import Home from './Pages/Home'
import Create from './Pages/Create'
import Update from './Pages/Update'
import Read from './Pages/Read'

function App() {
  

  return (
    <div>
       <BrowserRouter>
       <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Create />} />
        <Route path="/update/:id" element={<Update />} />
        <Route path="/read/:id" element={<Read />} />
        
       </Routes>
       </BrowserRouter>
    </div>
  )
}

export default App
