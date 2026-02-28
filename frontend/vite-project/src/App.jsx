import React from 'react'
import {BrowserRouter,Routes,Route} from "react-router-dom"

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min'; 
import CreatePost from './createpost'
import Feed from './feed';


function App() {
  
  
  return (
    
<BrowserRouter>
      <Routes>

        <Route path="/create-post" element={<CreatePost/>} />

        <Route path="/feed" element={<Feed/>} />









      </Routes>
</BrowserRouter>
  )
}


export default App
