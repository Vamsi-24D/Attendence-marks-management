import { useState } from 'react';
import logo from '../../Asserts/logo.png';
import logo1 from '../../Asserts/logo1.png';
import React, { useRef } from 'react';
import axios from 'axios';
import { useNavigate , useLocation} from 'react-router-dom';
const Otp = () => {
  const [otp, setOtp] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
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
    setOtp(otpValue);
  };
  
  const submitHandler = async () => {
    if (otp === '') {
      alert('Please enter OTP');
    } else {
    
      try {
        const response = await axios.post('http://localhost:5000/enteredotp', { otp });
        if (response.data.match === true) {
          navigate('/Admin_Dashboard', { state: { userData: location.state.userData } });
        } else {
          alert("Incorrect OTP.");
        }
      } catch (error) {
        console.error('Error:', error);
        alert('Error verifying OTP. Please try again.');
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
    <div className='inputs-box width-sp' >
       <h6 className='box-heading'>OTP</h6>
         <label className='box-text al-ctr'><br/>Please enter the verification code sent to your email address.<br/><br/></label>
         <div className="otp-input-container otp-flex al-ctr">
        {inputRefs.map((ref, index) => (
          <input
            key={index}
            type="text"
            ref={ref}
            onChange={(e) => handleInputChange(index, e)}
            maxLength="1"
            className="small-square otp-flex "

          />
        ))}
      </div><br/>
     <div className='al-ctr'><br/>
            <input type="submit" className='submit-button ' onClick={submitHandler}/>
          </div>
          <br/>
    </div>
    </>
  );}
export default Otp




