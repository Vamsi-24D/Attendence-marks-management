import { useState } from 'react';
import React from 'react';
import axios from 'axios';
const UploadQuestionPapers = () => {
  const [data, setData] = useState([
    { id: 1, name: "SELECT STUDENT",per:null},
  ]);
  const currentDate1 = new Date().toLocaleDateString();
  const [formData, setFormData] = useState({
    branch: '',
    year: '',
  });
  const handleposting = async(e) => {
    
    try{
      const response = await axios.post('http://localhost:5000/monthlyf', formData);
      const fetchedData = response.data; 
      const updatedData = fetchedData.map((item, index) => ({
        id: index + 1,
        name: item.pinnumber,
        per: item.present !== 0 ? ((item.present / item.working) * 100).toFixed(2) : 0, 
      }));
      try{
        const selectedValues = updatedData.map((item) => ({
          pinnumber: item.name,
          present: item.per,
        }));
        await axios.post('http://localhost:5000/monthlys',{
            attendanceData: selectedValues,
            branch: formData.branch,
            year: formData.year,
          });
          alert('Attendance updated successfully');  
      } catch (error) {
        console.error('Error during data fetch', error);
        alert('Error during data fetch. Please try again.');
      } 
    } catch (error) {
      console.error('Error during data fetch', error);
      alert('Error during data fetch. Please try again.');
    }
  };

  const currentDate = new Date();
  const currentDay = currentDate.getDate();
  const lastDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  
const isWithinFirstOrLastFiveDays = currentDay <= 10 || currentDay >= lastDayOfMonth - 9;

const showPostAttendanceButton = data.length === 0 ?( isWithinFirstOrLastFiveDays ? (
  <center>
    <p>Post Monthly Attendance for D{formData.branch}e <br/>
    and year 20{formData.year} joining batch ?</p>
    <button className="submit-button" onClick={() => handleposting()}>
      Post&nbsp;monthly Attendance
    </button>
    <p><br/>An e-mail has be sent to parents whose <br/>
    ward's Monthly Attendance is less than 65%</p>
  </center>
) : null):null;

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async(e) => {
    e.preventDefault();
    try{
      const response = await axios.post('http://localhost:5000/absentees', formData);
      const fetchedData = response.data; 
      const updatedData = fetchedData.map((item, index) => ({
        id: index + 1,
        name: item.pinnumber,
        per: item.present !== 0 ? ((item.present / item.working) * 100).toFixed(2) : 0, // Calculate 'per'
      }));
      setData(updatedData);
        
    } catch (error) {
      console.error('Error during data fetch', error);
      alert('no student in this class has attendance below 65% please click next to post monthly attendance');
    }
  };
  const handleSubmit2 = async (e, nameToDelete,per) => {
  e.preventDefault();
  const updatedData = data.filter((item) => item.name !== nameToDelete);
  setData(updatedData);
  if(per!=null){
  axios.post('http://localhost:5000/absemail', { nameToDelete,per })
      .catch(error => {
        console.error('Error sending email', error);
      }); }      
};
  const handlereport = async(pinNumber,per) => {
     
      try {
        const response = await axios.post('http://localhost:5000/getprint', { pinNumber });
        const users=response.data; 
         const { name,pinnumber,parentphonenumber,branch} = users[0];
        const printContent = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title> </title>
        <style>
          /* Define your CSS styles here */
          .letter {
            font-family: Arial, sans-serif;
            line-height: 1.5;
            margin: 20px;
          }
          .header {
            text-align: right;
          }
          .greeting {
            margin-bottom: 20px;
          }
        </style>
        
      </head>
      <body>
        <div class="letter">
          <div class="header">
            Andhra Polytechnic , Kakinada.
            <br/>
            ${currentDate1}
          </div>
          <div class="content">
            <p>To</p>
            <br>
            <br>
            <p><strong>Subject:</strong> Concerns Regarding ${name}'s Attendance at Andhra Polytechnic Kakinada</p>
            <div class="greeting">
              <p>Sir / Madam ,</p>
              
              I am writing to bring to your attention the attendance record of ${name},
              who is enrolled with Pin Number ${pinnumber} to ${branch} at Andhra Polytechnic , Kakinada.
              Student's attendance percentage is ${per}%. This has fallen below the expected threshold of 65%.
              <b>I wish to inform you that if a student has fallen below the 
              expected annual attendance threshold of 65% , As per policy of SBTET,the student will be 'detained.'
              if a student attendance is between 65% and 75%, requires the payment of a condonation fee.</b>
              An e-mail regarding the same will also be sent to your mail address ${parentphonenumber}.
              
              Thank you for your attention to this matter.
              
            </div>
            
          </div>
          <div class="footer">
            <p>With regards,</p>
            <p><BR/></p>
            <p>Classs Teacher</p>
            <p>${branch}</p>
            <p>ANDHRA POLYTECHNIC, KAKINADA</p>
            <p>Cell:09912342010</p>
          </div>
        </div>
      </body>
            </html>`;
  
        const printWindow = window.open('APT, KKD', '_blank');
        printWindow.document.write(printContent);
        printWindow.document.close();
        printWindow.focus();
        printWindow.print();
        printWindow.close();
      } catch (error) {
        console.error('Error fetching user data', error);
      }
        
      }
  return (
      
        
  <div className='table1'>
    <div className='entire'>
      <div>
        <div className="i-box">
          <select
            id="branch"
            name="branch"
            className='att2-input-row'
            value={formData.branch}
            onChange={handleFormChange}
          >
            <option value="" disabled selected>
              Select Department
            </option>
            <option value="cm">DCME </option>
        <option value="ec">DECE </option>
        <option value="ee">DEEE </option>
        <option value="mech">DMEC </option>
        <option value="c">DCE </option>
        <option value="ae">DAE</option> 
        <option value="arch">DARCH </option>
          </select>
          <br />
          <select
            id="year"
            name="year"
            className='att2-input-row'
            value={formData.year}
            onChange={handleFormChange}
          >
            <option value="" disabled selected>
              Year of joining (of batch)
            </option>
            <option value="21">2021</option>
        <option value="22">2022</option>
        <option value="23">2023</option>
          </select><button
            type="submit"
            className="submit-button p-lft"
            onClick={handleSubmit}
          >
            Submit
          </button>
        </div>
      </div>
      <div >
      <form >
          <tbody className='table-text '>
          
          {data.map((item) => (
            <div>
            
            <tr key={item.id}>
              
            {item.name !== "SELECT STUDENT" && (
              <>

              <th className='thimp'>{item.name}&nbsp;&nbsp;:&nbsp;&nbsp;</th>
              <td className='thimpx'>{(Number(item.per)).toFixed(2)}%&nbsp;</td>

              <td>
              <input type="button" className='invalid-buttonx' onClick={() => handlereport(item.name,item.per)} value=' Print Letter'  />
             
              </td>
              </>)}
              
              <td>
              <input type="button" className='blue-button' value=' Next  ' onClick={(e) => handleSubmit2(e, item.name,item.per)} />
              </td>
            </tr>
             <br/>
             </div>
          ))}
        </tbody>
        </form>
        {showPostAttendanceButton}
      </div>
    </div>
</div>);
};

export default UploadQuestionPapers;
