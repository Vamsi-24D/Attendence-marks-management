import React, { useState } from 'react';
import axios from 'axios';

const Relevestudents = () => {
  const [data, setData] = useState([
    { id: 1, name: "SELECT STUDENT", per1: null, per2: null, per3: null, per4: null, per5: null },
  ]);

  const [formData, setFormData] = useState({
    branch: '',
    year: '',
    semester: '', // Added state to track the selected semester
  });

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const [submitted, setSubmitted] = useState(false); // State to track form submission

  const handleSemesterChange = (e) => {
    setFormData({
      ...formData,
      semester: e.target.value, // Update the selected semester
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/admviewattendance', formData);
      const fetchedData = response.data;
      const updatedData = fetchedData.map((item, index) => {
        return {
          id: index + 1,
          name: item.pinnumber,
          per1: (Number(item.m1) + Number(item.m2) + Number(item.m3) + Number(item.m4) + Number(item.m5) + Number(item.m6) + Number(item.m7) + Number(item.m8) + Number(item.m9) + Number(item.m10) + Number(item.m11) + Number(item.m12)) / 12,
          per2: Number(item.m13) + Number(item.m14) + Number(item.m15) + Number(item.m16) + Number(item.m17) + Number(item.m18),
          per3: Number(item.m19) + Number(item.m20) + Number(item.m21) + Number(item.m22) + Number(item.m23) + Number(item.m24),
          per4: Number(item.m25) + Number(item.m26) + Number(item.m27) + Number(item.m28) + Number(item.m29) + Number(item.m30),
          per5: Number(item.m31) + Number(item.m32) + Number(item.m33) + Number(item.m34) + Number(item.m35) + Number(item.m36)
        }
      });
      setData(updatedData);
      setSubmitted(true);

    } catch (error) {
      console.error('Error during data fetch', error);
      alert('No student in this class has attendance below 65%. Please click next to post monthly attendance.');
    }
  };

  const handleSubmit2 = async (e, nameToDelete,sem,per) => {
    e.preventDefault();
    const updatedData = data.filter((item) => item.name !== nameToDelete);
    setData(updatedData);
    if(per!=null){
    axios.post('http://localhost:5000/yearlyemail', { nameToDelete,sem,per })
        .catch(error => {
          console.error('Error sending email', error);
        }); }      
  };
    const handlereport = async(pinNumber,sem,per) => {
       
        try {
          const response = await axios.post('http://localhost:5000/getprint', { pinNumber });
          const users=response.data; 
           const { name,pinnumber,parentphonenumber,branch} = users[0];
           let feeMessage = '';

       if (per < 65) {
          feeMessage = 'the student will be detained.';
        } else if (per >= 65 && per <= 75) {
          feeMessage = 'requires the payment of a condonation fee of 2003 rupees.';
        }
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
             
            </div>
            <div class="content">
              <p>To</p>
              <br>
              <br>
              <p><strong>Subject:</strong> Regarding ${name}'s Annual Attendance at Andhra Polytechnic Kakinada</p>
              <div class="greeting">
                <p>Sir / Madam ,</p>
                
                I am writing to bring to your attention the attendance record of ${name},
                who is enrolled with Pin Number ${pinnumber} to semester${sem} in ${branch} at Andhra Polytechnic , Kakinada.
                Student's attendance percentage is ${per}%. 
                <b>I wish to inform you that if a student has fallen below the 
                expected annual attendance threshold of 65%, As per policy of SBTET, ${feeMessage}</b>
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
  const getPercentageBySemester = (item) => {
    const percentage = calculatePercentage(item);

    if (percentage === null) {
      return '-';
    } else if (percentage < 65) {
      return <span style={{ color: 'red' }}>{percentage.toFixed(2)} %</span>;
    } else if (percentage >= 65 && percentage <= 75) {
      return <span style={{ color: 'yellow' }}>{percentage.toFixed(2)} %</span>;
    } else {
      return null;
    }
  };

  const calculatePercentage = (item) => {
    switch (formData.semester) {
      case '1':
        return item.per1 !== null ? item.per1 : null;
      case '3':
        return item.per2 !== null ? item.per2 : null;
      case '4':
        return item.per3 !== null ? item.per3 : null;
      case '5':
        return item.per4 !== null ? item.per4 : null;
      case '6':
        return item.per5 !== null ? item.per5 : null;
      default:
        return null;
    }
  };

  return (
    <div className='flex'>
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
            
          </select>

          <select
            id="semester"
            name="semester"
            className='att2-input-row'
            value={formData.semester}
            onChange={handleSemesterChange}
          >
            <option value="" disabled selected>
              Select Semester
            </option>
            <option value="1">Year1</option>
            <option value="3">Sem3</option>
            <option value="4">Sem4</option>
            <option value="5">Sem5</option>
            <option value="6">Sem6</option>
          </select>
          <br />
          <center>
            <button
              type="submit"
              className="submit-button"
              onClick={handleSubmit}
            >
              Submit
            </button>
          </center>
        </div>
      </div>
      <div>
      {submitted && (
          <form>
            <div className='name1'>
              <table  className='custom-table1' cellPadding={1}>
                <tbody className='table-text '>
                  <tr>
                    <th>Student Pin Number</th>
                    <th>&nbsp;&nbsp;&nbsp;&nbsp;{formData.semester !== '' ? `Semester ${formData.semester}` : ''}</th>
                    <th>&nbsp;&nbsp;&nbsp;&nbsp;Send Post</th>
                    
                   <th>&nbsp;&nbsp;Send Email&nbsp;&nbsp;</th>
                  </tr>
                  {data.map((item) => {
                    const percentage = calculatePercentage(item);

                    if (item.name !== "SELECT STUDENT" && percentage !== null) {
                      if (percentage > 75) {
                        return null;
                      } else {
                        return (
                          <tr key={item.id}>
                            <td className='thimp'>&nbsp;&nbsp;&nbsp;{item.name}</td>
                            <td className='thimpx'>{getPercentageBySemester(item)}</td>
                            <td>
                              <input type="button" className='invalid-buttonx' onClick={() => handlereport(item.name, formData.semester, percentage.toFixed(2))} value='Print Letter' />
                              
                            </td>
                            
                            <td>
                            <input type="button" className='blue-button' value='Next' onClick={(e) => handleSubmit2(e, item.name,formData.semester,percentage.toFixed(2))} />
                            </td>
                          </tr>
                        );
                      }
                    } else {
                      return null;
                    }
                  })}
                </tbody>
              </table>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Relevestudents;
