import React, { useState, useEffect } from 'react';
import axios from 'axios';
const Attendance = () => {
  const today = new Date();
  const selectedDate = today.toDateString();
  const [isTableVisible, setIsTableVisible] = useState(false); 
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    branch: '',
    year: '',
  });

  const [data, setData] = useState([
    { id: 1, name: "SELECT STUDENT", isChecked: false, selectedValue: '7' },
  ]);

  const handleCheckboxChange = (id) => {
    setData((prevState) =>
      prevState.map((item) =>
        item.id === id
          ? {
              ...item,
              isChecked: !item.isChecked,
              selectedValue: item.isChecked ? '7' : '0',
            }
          : item
      )
    );
  };

  const handleDropdownChange = (id, value) => {
    setData((prevState) =>
      prevState.map((item) =>
        item.id === id
          ? {
              ...item,
              selectedValue: value,
            }
          : item
      )
    );
  };

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Check if the current time is within the allowed time range (9:30 AM - 4:30 PM)
  const isWithinAllowedTime = () => {
    const now = new Date();
    const startTime = new Date();
    startTime.setHours(9, 30, 0); // 9:30 AM
    const endTime = new Date();
    endTime.setHours(17, 0, 0); // 5:00 PM

    return now >= startTime && now <= endTime;
  };

  const [isEditable, setIsEditable] = useState(isWithinAllowedTime());

  useEffect(() => {
    // Check every minute if the time should allow editing
    const timer = setInterval(() => {
      setIsEditable(isWithinAllowedTime());
    }, 60000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  const handleSubmit = async(e) => {
    e.preventDefault();
    try{
        const response = await axios.post('http://localhost:5000/fetchdet', formData);
        const fetchedPinnumbers = response.data.map(item => item.pinnumber);
        
        // Create new data array with the fetched pin numbers
        const updatedData = fetchedPinnumbers.map((pin, index) => ({
          id: index + 1,
          name: pin,
          isChecked: false,
          selectedValue: '7', // Default value for selectedValue
        }));
        
        // Update the data state with the new array
        setData(updatedData);
        setIsSubmitted(true);
        setIsTableVisible(true);   
    } catch (error) {
      console.error('Error during data fetch', error);
      alert('No students from this class are registered');
    }
  };
  const handleUpload = async(e) => {
    if(isEditable==1){
      {
        try {
          const selectedValues = data.map((item) => ({
            pinnumber: item.name,
            present: item.selectedValue,
          }));
          await axios.post('http://localhost:5000/updateMultipleAttendance',{
            attendanceData: selectedValues,
            branch: formData.branch,
            year: formData.year,
          });
  
          // Update flag to indicate the update has been performed for this year and branch
          alert('Attendance updated successfully');
        } catch (error) {
          console.error('Error updating attendance:', error);
          alert('Error updating attendance. Please try again.');
        }
      } 
    }
    else{alert("please upload attendance betwee 9:00 AM and 5:00 PM only")}
  };

  return (
    <div>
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
              
              
              <button
                type="submit"
                className="submit-button p-lft"
                onClick={handleSubmit}
              >
                Submit
              </button>
            </div>
          </div>
          {isTableVisible && ( 
          <div className={`dashb-table name1 ${isEditable ? '' : 'not-editable'}`}>
          Date:{selectedDate}
            <form>
              <tbody className='table-text'>
              <tbody className='table-text'>
              <tr>
                <th>&nbsp;Student Pin Number&nbsp;</th>
                <th>&nbsp;Tick if absent&nbsp;</th>
                <th>&nbsp;Select number of &nbsp;<br />&nbsp;periods Attended&nbsp;</th>
              </tr>
              {data.map((item) => (
                <tr key={item.id}>
                  <th>{item.name}</th>
                  <td >
                    <input
                      type="checkbox"
                      checked={item.isChecked}
                      onChange={() => isEditable && handleCheckboxChange(item.id)}
                      disabled={!isEditable}
                      
                    />
                  </td>
                  <td>
                    <select
                      id={`branch_${item.id}`}
                      name={`branch_${item.id}`}
                      className="att-input-row"
                      value={item.selectedValue}
                      disabled={!isEditable || item.isChecked}
                      onChange={(e) =>
                        isEditable && handleDropdownChange(item.id, e.target.value)
                      }
                    >
                      {Array.from({ length: 7 }, (_, index) => (
                        <option key={index + 1} value={index + 1}>
                          {index + 1}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
              </tbody>
              <br />
              {isSubmitted && (
        <button
          type="submit"
          className="submit-button p-lft"
          onClick={handleUpload}
        >
          Upload
        </button>
      )}
            </form>
          </div>)}
        </div>
      </div>
    </div>
  );
};

export default Attendance;