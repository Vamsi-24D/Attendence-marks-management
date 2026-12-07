import React, { useState } from 'react';
import logo from '../../Asserts/logo.png';
import logo1 from '../../Asserts/logo1.png';
import '../../App.css';
import { useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import axios from 'axios';

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    phonenumber: '',
    parentphonenumber: '',
    password: '',
    pinnumber: '',
    email: '',
    branch: 'DCME-shift1-', // Default value
    confirmPassword: '',
  });

  const SubmitHandler = async (e) => {
    e.preventDefault();
  
    if (validateForm()) {
      try{
        const response = await axios.post('http://localhost:5000/signup',formData)
          console.log(response.data)
          alert('registration successful!');
          navigate('/Login');
        
      } catch (error) {
        console.error('Error during signup:', error);
        alert('An error occurred during signup. Please try again.');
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

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const validateForm = () => {
    const regex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
    const pinRegex = /^\d{5}-[a-z]{2}-\d{3}$/;
    if (!pinRegex.test(formData.pinnumber)) {
      alert('Invalid Pin number format. It should be in the format "21010-aa-111"');
      return false;
    }
    if (!regex.test(formData.password)) {
      alert('Password should contain a capital letter, a lowercase letter, a symbol, a number, and be at least 8 characters long');
      return false;
    } else if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match. Please confirm your password.');
      return false;
    } else {
      return true;
    }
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
 <h6 className='box-heading'>SignUp</h6>
        <form onSubmit={SubmitHandler} className="Login">
          <div className='su-row-div'>
            <div className='su-div1'>
              <p className='box-inp-head'>Name</p>
              <input type="text" className='su-input-row' name="name" value={formData.name} onChange={handleInputChange} required />
              <p className='box-inp-head'>Phone Number</p>
              <input type='tel' className='su-input-row' name="phonenumber" minLength={10} maxLength={10} value={formData.phonenumber} onChange={handleInputChange} required />
              <p className='box-inp-head'>Parent's E-mail </p>
              <input type='email' className='su-input-row' name="parentphonenumber" 
              value={formData.parentphonenumber} onChange={handleInputChange} required />           
              <p className='box-inp-head'>Password</p>
              <div className="su-password-input">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className='su-inp-pw'
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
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
            </div>
            <div className='su-div2'>
              <p className='box-inp-head'>Pin Number</p>
              <input type="text" className='su-input-row' name="pinnumber" maxLength={12} value={formData.pinnumber} onChange={handleInputChange} required />
              <p className='box-inp-head'>Email</p>
              <input type="email" className='su-input-row' name="email" value={formData.email} onChange={handleInputChange} required />
              <p className='box-inp-head' htmlFor="branch">Branch</p>
              <select id="branch" name="branch" className='su-input-row-dd' value={formData.branch} onChange={handleInputChange}>
              <option value="DCME-shift1-">DCME -SHIFT 1-</option>
              <option value="DCME-shift2-">DCME -SHIFT 2-</option>
              <option value="DECE-shift1-">DECE -SHIFT 1-</option>
              <option value="DECE-shift2-">DECE -SHIFT 2-</option>
              <option value="DEEE-shift1-">DEEE -SHIFT 1-</option>
              <option value="DEEE-shift2-">DEEE -SHIFT 2-</option>
              <option value="DMEC">DMEC -SHIFT 1-</option>
              <option value="DCE">DCE -SHIFT 1-</option>
              <option value="DAE">DAE -SHIFT 1-</option>
              <option value="DARCH">DARCH -SHIFT 1-</option>
              </select>
              <p className='box-inp-head'>Confirm Password</p>
              <input type="password" className='su-input-row' name="confirmPassword" value={formData.confirmPassword} onChange={handleInputChange} />
            </div>
          </div><br />
          <div className='al-ctr'>
            <input type="submit" className='submit-button' value=' Sign Up ' />
          </div>
        </form>
        <p className='box-text al-ctr'><br />Already have an account? <a className='link' href='/Login'>Login</a></p>
   </div>

</>
  );
};

export default SignUp;
