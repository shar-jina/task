import Authen from "./Pages/Authen"


import{ Route,  Routes } from 'react-router-dom'
import Login from "./Pages/Login"
import { ToastContainer } from 'react-toastify'
import Blog from "./Pages/Blog"




function App() {
  

  return (
    <>
       <ToastContainer
position="top-right"
autoClose={5000}

theme="light"
/>
    <Routes>
      <Route path="/" element={<Authen/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/blog" element={<Blog/>}/>



    </Routes>
   
    </>
  )
}

export default App
