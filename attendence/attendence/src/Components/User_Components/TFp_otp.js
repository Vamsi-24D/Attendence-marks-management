import React, { useRef, useState } from 'react';
import logo from '../../Asserts/logo.png';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import logo1 from '../../Asserts/logo1.png';
import axios from 'axios';

const TFp_otp = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
      pinNumber: '',
      otp: '',
      password: '',
      confirmPassword: '',
    });
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();
    const inputRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];
  
    const handleInputChange = (index, e) => {
      const input = e.target;
      const value = input.value;
  
      if (value && index < 3) {
        inputRefs[index + 1].current.focus();
      }
      let otpValue = '';
      for (let i = 0; i < inputRefs.length; i++) {
        otpValue += inputRefs[i].current.value;
      }
  
      setFormData((prevData) => ({
        ...prevData,
        otp: otpValue,
      }));
    };
  
    const handlePinNumberChange = (e) => {
      const value = e.target.value;
      setFormData((prevData) => ({
        ...prevData,
        pinNumber: value,
      }));
    };
  
    const handlePasswordChange = (e) => {
      const value = e.target.value;
      setFormData((prevData) => ({
        ...prevData,
        password: value,
      }));
    };
  
    const handleConfirmPasswordChange = (e) => {
      const value = e.target.value;
      setFormData((prevData) => ({
        ...prevData,
        confirmPassword: value,
      }));
    };
  
    const togglePasswordVisibility = () => {
      setShowPassword(!showPassword);
    };
  
    const handleStepChange  = async () => {
      if (step === 1) {
        
        
          const password = formData.password;
          axios.post('http://localhost:5000/tfotp', { password })
          .then(response => {
            console.log('Response from server:', response.data);
            setStep(2);
          })
          .catch(error => {
            console.error('Error making the request:', error);
          });
        
       
      } else if (step === 2) {
        if (formData.otp === '') {
          alert('Please enter OTP');
        } else {
          try {
            const otp=formData.otp;
            const response = await axios.post('http://localhost:5000/enteredotp', { otp });
            if (response.data.match === true) {
             setStep(3);
            } else {
              alert("Incorrect OTP.");
            }
          } catch (error) {
            console.error('Error:', error);
            alert('Error verifying OTP. Please try again.');
          }
        }
      } else if (step === 3) {
        const regex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
        if (!regex.test(formData.password)) {
          alert('Password should contain a capital letter, a lowercase letter, a symbol, a number, and be at least 8 characters long');
        } else if (formData.password !== formData.confirmPassword) {
          alert('Passwords do not match. Please confirm your password.');
        } else {
          try {
            const response = await axios.post('http://localhost:5000/tchangepassword',formData);
            if (response.data.match === true) { 
             alert('Your password is updated successfully.');
             navigate('/Login')
            
            }
          } catch (error) {
            console.error('Error:', error);
            alert('Error in password change. Please try again.');
          }   ;
        }
      }
    };
  
    return (
      <>
      <div className=' flex1 bg-he'>
          <img src={logo} alt="LOGO OF ANDHRA POLYTECHNIC KAKINADA" className='logo' />
          <div className='college-head' >
            <p className='college-head1'> ANDHRA POLYTECHNIC KAKINADA <small className='q-sm'> Estd.1947 </small></p>
         <center className='college-head2'> Affilitated to the State Board of Technical Education  , Vijayawada.</center></div>
          <img src={logo1} alt="LOGO OF ANDHRA POLYTECHNIC KAKINADA" className='logo' />
        </div>
        <div className='inputs-box width-sp'>
          <h6 className='box-heading'>FORGOT PASSWORD</h6>
          {step === 1 ? (
            <>
              <label className='box-text al-ctr'>
                <br />
                Please enter your Phone Number. An OTP will be sent to the registered E-mail id
                <br />
                <br />
              </label>
              <p className='box-text'>
                <b>Phone Number:</b>
                <input type="text" className='input-row' maxLength={12} onChange={handlePinNumberChange} required />
              </p>
              <p
              className='box-text al-rght fg-pw link'
              onClick={() => navigate('/Fp_otp')}
            >
              Student ?
            </p>
            </>
          ) : step === 2 ? (
            <>
              <label className='box-text al-ctr'>
                <br />
                Please enter the verification code sent to your email address.
                <br />
                <br />
              </label>
              <div className="otp-input-container otp-flex al-ctr">
                {inputRefs.map((ref, index) => (
                  <input
                    key={index}
                    type="text"
                    ref={ref}
                    onChange={(e) => handleInputChange(index, e)}
                    maxLength="1"
                    className="small-square otp-flex"
                  />
                ))} <br/> <br/>
              </div>
            </>
          ) : (
            <>
              <p className='box-inp-head'>Password</p>
              <div className="password-input">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className='su-inp-pw'
                  onChange={handlePasswordChange}
                  required
                />
                <div className='al-rght'><span
                  onClick={togglePasswordVisibility}
                  className='toggle-password-visibility'
                >
                  {showPassword ? <FaEye/> : <FaEyeSlash/> } 
                </span>
                </div>
              </div>
              <p className='box-inp-head'><br/>Confirm Password<br/></p>
             
                <input
                type="password"
                className='input-row'
                onChange={handleConfirmPasswordChange}
                required
              />
              
              <br/>
            </>
          )}
          <div className='al-ctr'>
            {step !== 3 ? (
              <button type="button" onClick={handleStepChange} className='fg-pw-bu'>
                {step === 1 ? 'Submit' : 'Verify'}
              </button>
            ) : (
              <button type="button" onClick={handleStepChange} className=' fg-pw-bu'>
                Set&nbsp;Password
              </button>
            )}
          </div>
          <br/>
        </div>
      </>
    );
  };

export default TFp_otp