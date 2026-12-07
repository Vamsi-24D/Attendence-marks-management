import React from 'react';
import { Routes, Route } from 'react-router-dom'
import Otp from './Components/Admin_Components/Otp'
import Login from './Components/User_Components/Login'
import SignUp from './Components/User_Components/SignUp';
import Dashboard from './Components/User_Components/Dashboard';
import Admin_Dashboard from './Components/Admin_Components/Admin_Dashboard';
import Fp_otp from './Components/User_Components/Fp_otp';
import Homepage from './Components/User_Components/Homepage';
import TFp_otp from './Components/User_Components/TFp_otp';

const Routing = () => {
  return (
    <>
      <Routes>
        <Route path="/SignUp" element={<SignUp/>}/>
        <Route path="/Otp" element={<Otp/>}/>
        <Route path="/Fp_otp" element={<Fp_otp/>}/>
        <Route path="/TFp_otp" element={<TFp_otp/>}/>
        <Route path="/" element={<Homepage/>}/>
        <Route path="/Login" element={<Login/>}/>
        <Route path="/Dashboard" element={<Dashboard/>} />
        <Route path="/Admin_Dashboard" element={<Admin_Dashboard/>} />
      </Routes>
    </>
  )
}

export default Routing