import React, { useState } from 'react';
import logo from '../../Asserts/logo.png';
import logo1 from '../../Asserts/logo1.png';
import '../../App.css';
import { useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import axios from 'axios';

const Login = () => {
  const [role,setRole]=useState('')
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const SubmitHandler = async (e) => {
    e.preventDefault();
    try {
    let response2,response;
    if (role === '1') {
      response = await axios.get(`http://localhost:5000/login/${formData.email}/${formData.password}`);
    } else {
      response = await axios.get(`http://localhost:5000/adminlogin/${formData.email}/${formData.password}`);
      response2=response;
    }

    if (response.data === 'User not found' ) {
      alert('User not found, please register');
    } else {
     
      if (role === '1') {       
        navigate('/Dashboard', { state: { userData: response.data } });
      } else {
        const email = formData.email;
        axios.post('http://localhost:5000/otp', { email })
          .then(response => {
            
            if (role === '2'){
            navigate('/Otp', { state: { userData: response2.data } });}
          })
          .catch(error => {
            console.error('Error making the request:', error);
          });

      }
    }
  } catch (error) {
    if (error.response && error.response.status === 404) {
      alert('User not found, please register');
    } else {
      console.log('Error signing in:', error);
      alert('Login error, please try again later');
    }
  }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleRoleChange = (e) => {
    setRole(e.target.value);
  };


  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
   <> <div className=' flex1 bg-he'>
        <img src={logo} alt="LOGO OF ANDHRA POLYTECHNIC KAKINADA" className='logo' />
        <div className='college-head' >
          <p className='college-head1'> ANDHRA POLYTECHNIC KAKINADA <small className='q-sm'> Estd.1947 </small></p>
       <center className='college-head2'> Affilitated to the State Board of Technical Education  , Vijayawada.</center></div>
        <img src={logo1} alt="LOGO OF ANDHRA POLYTECHNIC KAKINADA" className='logo' />
      </div>
     
      <div className='inputs-box width-sp'>
        <h6 className='box-heading'>Login</h6>
        <form onSubmit={SubmitHandler} className="Login">
          <div className="option">
            <label className="role">
              <input
                type="radio"
                name="role"
                value="1"
                onChange={handleRoleChange}
                required
              />
              Student
            </label>
            <label className="role">
              <input
                type="radio"
                name="role"
                value="2"
                onChange={handleRoleChange}
                required
              />
              Faculty
            </label>
            
          </div>
          <p className='box-inp-head'>Email</p>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className='input-row'
            required
          />
          <p className='box-inp-head'><br />Password</p>
          <div className="password-input">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className='input-row'
              required
            />
            <div className='al-rght'>
              <span
                onClick={togglePasswordVisibility}
                className='toggle-password-visibility'
              >
                {showPassword ? <FaEye /> : <FaEyeSlash />}
              </span>
            </div>
          </div>
          <p
            className='box-text al-rght fg-pw link'
            onClick={() => navigate('/Fp_otp')}
          >
            Forgot password ?
          </p>
          <div className='al-ctr'>
            <input type="submit" className='submit-button' />
          </div>
        </form>
        <p className='box-text al-ctr'>
          <br />You don't have an account?{' '}
          <a className='link' href='/signup'>
            Register
          </a>
        </p>
        </div>
      
  </>
  );
};

export default Login;
