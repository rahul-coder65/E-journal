import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Button } from 'reactstrap';
import Base from './components/Base.js';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import About from './pages/About';
import ContactUs from './pages/ContactUs';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useEffect, useState } from "react";
import Userdashboard from './pages/Userdashboard';
import PrivateRoute from './components/PrivateRoute';
import ProfileInfo from './pages/ProfileInfo';
import PostPage from './pages/PostPage';

function App() {
  useEffect(() => {
    document.title = 'sush-Journal';
  });
  return (
    <div className="App">
     
    

      <BrowserRouter>
      <ToastContainer/>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/login" element={<Login />} />

          <Route path="/signup" element={<Signup />} />

          <Route path="/about" element={<About />} />

          <Route path="/contact" element={<ContactUs />} />

          <Route path="/posts/:postId" element={<PostPage />} />

          

          <Route path="/user" element={<PrivateRoute />} 
          
          >
            <Route path="dashboard" element={<Userdashboard />} />

            <Route path="profile" element={<ProfileInfo />} />

            </Route>


        </Routes>
      </BrowserRouter>

     
    
    

    </div>
  );
}

export default App;
