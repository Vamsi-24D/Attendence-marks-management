import React, { useState } from 'react';
import axios from 'axios';

const Releved = () => {
  const [pinnumber, setPinnumber] = useState('');
  const [pinnumber2, setPinnumber2] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phonenumber, setPhoneNumber] = useState('');
  const [parentPhoneNumber, setParentPhoneNumber] = useState('');
  const [branch, setBranch] = useState('');
  const [selected, setSelected] = useState(false);
  const [selected2, setSelected2] = useState(false);
  const [per, setPer] = useState('');
  const handleFormChange = (e, inputType) => {
    const inputValue = e.target.value;
  
    if (inputType === 'pinnumber') {
      setPinnumber(inputValue);
      setSelected(false);
    } else if (inputType === 'pinnumber2') {
      const isValidInput = !(
        inputValue.charAt(2) === '0' &&
        inputValue.charAt(3) === '1' &&
        inputValue.charAt(4) === '0'
      );
  
      if (isValidInput) {
        setPinnumber2(inputValue);
        setSelected2(false);
      } 
    }
  };
  
  const handlePercentageChange = (e) => {
    const inputValue = e.target.value;
    const isValidPercentage = /^\d{0,3}(\.\d{0,2})?$/.test(inputValue) && parseFloat(inputValue) <= 100;
  
    if (isValidPercentage || inputValue === '') {
      setPer(inputValue);
    } 
    
  };
  const handledelete = (pinnumber) => {
    alert('this will permanently delete student data from database')
    axios.post('http://localhost:5000/deletestudents', { pinnumber })
      
      .catch(error => {
        console.error('Error making the request:', error);
      });
      setSelected(false);
  };
  const handleattendance = (pinnumber,per) => {
    axios.post('http://localhost:5000/transferatt', { pinnumber,per })
      .catch(error => {
        console.error('Error sending email', error); 
      })
      setSelected2(false);
  };
  const handlereport = async (pinNumber, selectionType) => {
    try {
      const response = await axios.post('http://localhost:5000/getprint', { pinNumber });
      const users = response.data;
      if (users.length > 0) {
        setParentPhoneNumber(users[0].parentphonenumber);
        setName(users[0].name);
        setPhoneNumber(users[0].phonenumber);
        setBranch(users[0].branch);
        setEmail(users[0].email);
        if (selectionType === 'selected2') {
          setSelected2(true);
          setSelected(false);
        } else if (selectionType === 'selected') {
          setSelected(true);
          setSelected2(false);
        }
      }
    } catch (error) {
      console.error('Error fetching user data', error);
    }
  };

  return (
    <div className='dashboard-headerx'>
       <br />
      <p className='homebh'> Attendance Transffer<small> (Transffered Candidates Only) </small></p> 
      <label>Enter Pin Number&nbsp;:&nbsp;</label>
      <input
        className='nput'
        name="pinnumber"
        value={pinnumber2}
        onChange={(e) => handleFormChange(e, 'pinnumber2')}
      />&nbsp;&nbsp;
      <input
        type="button"
        className='blue-button1'
        onClick={() => handlereport(pinnumber2, 'selected2')}
        value='Select'
      />
      
      <br />
      {selected2 && (
          <div> 
        <div className='entire1'>
          <div>
            <p>Name:<b> {name} </b></p>
            <p>Pin-Number:<b> {pinnumber2}</b></p>
            <p>E-Mail:<b> {email}</b></p>
          </div>
          <div>
            <p>Phone-Number:<b> {phonenumber}</b></p>
            <p>Parent's E-Mail:<b> {parentPhoneNumber}</b></p>
            <p>Branch:<b> {branch}</b></p>
          </div>
          </div>
          <center>
          <label>Enter Year 1 Attendance&nbsp;:&nbsp;</label>
          <input
  className='nput'
  type='number'
  value={per}
  onChange={handlePercentageChange}
/>&nbsp;&nbsp;
      <input
        type="button"
        className='blue-button1'
        onClick={() => handleattendance(pinnumber2,per)}
        value='Post'
      />
      
          </center>
        </div>
       
      )}
      <hr />
      <p className='homebh'> Delete Student Data<small> (Transffered and Detained Candidates) </small></p> 
      <label>Enter Pin Number&nbsp;:&nbsp;</label>
      <input
        className='nput'
        name="pinnumber"
        value={pinnumber}
        onChange={(e) => handleFormChange(e, 'pinnumber')}
      />&nbsp;&nbsp;
      <input
        type="button"
        className='blue-button1'
        onClick={() => handlereport(pinnumber, 'selected')}
        value='Select'
      />
      <br />
      {selected && (
        <div> 
        <div className='entire1'>
          <div>
            <p>Name:<b> {name} </b></p>
            <p>Pin-Number:<b> {pinnumber}</b></p>
            <p>E-Mail:<b> {email}</b></p>
          </div>
          <div>
            <p>Phone-Number:<b> {phonenumber}</b></p>
            <p>Parent's E-Mail:<b> {parentPhoneNumber}</b></p>
            <p>Branch:<b> {branch}</b></p>
          </div>
          </div>
          <center>
            <input
              type="button"
              className='invalid-button1'
              onClick={() => handledelete(pinnumber)}
              value='delete student data'
            />
          </center>
        </div>
      )}
    </div>
  );
};

export default Releved;
