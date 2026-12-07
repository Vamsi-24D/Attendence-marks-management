import { useState } from 'react';
import React from 'react';
import axios from 'axios';
const Viewuser = () => {
 
  const [data, setData] = useState([
    { id: 1, name: "SELECT STUDENT",per1:null,per2:null,per3:null,per4:null,per5:null},
  ]);

  const [formData, setFormData] = useState({
    branch: '',
    year: '',
  });

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async(e) => {
    e.preventDefault();
    try{
      const response = await axios.post('http://localhost:5000/admviewattendance', formData);
      const fetchedData = response.data; 
      const updatedData = fetchedData.map((item, index) => {
        
        return {
          id: index + 1,
          name: item.pinnumber,
          per1: (Number(item.m1)+Number(item.m2)+Number(item.m3)
          +Number(item.m4)+Number(item.m5)+Number(item.m6)+
          Number(item.m7)+Number(item.m8)+Number(item.m9)+
          Number(item.m10)+Number(item.m11)+Number(item.m12))/12,
          per2:Number(item.m13)+Number(item.m14)+Number(item.m15)+
          Number(item.m16)+Number(item.m17)+Number(item.m18),
          per3:Number(item.m19)+Number(item.m20)+Number(item.m21)+
          Number(item.m22)+Number(item.m23)+Number(item.m24),
          per4:Number(item.m25)+Number(item.m26)+Number(item.m27)+
          Number(item.m28)+Number(item.m29)+Number(item.m30),
          per5:Number(item.m31)+Number(item.m32)+Number(item.m33)+
          Number(item.m34)+Number(item.m35)+Number(item.m36)
        }
      });
      setData(updatedData);
        
    } catch (error) {
      console.error('Error during data fetch', error);
      alert('no student in this class has attendance below 65% please click next to post monthly attendance');
    }
  };
  
  
  return (
      
        
  <div>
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
      <div >
      <form >
        <div className='dashb-table name1'>
        <table border={1} className='custom-table' cellPadding={1}>
         
          <tbody className='table-text '>
          <tr>
            <th>Student Pin Number</th>
            <th>Year1</th>
            <th>Sem3</th>
            <th>Sem4</th>
            <th>Sem5</th>
            <th>Sem6</th>
          </tr>
          {data.map((item) => (
            
            
            <tr key={item.id}>
              
            {item.name !== "SELECT STUDENT" && (
              <>

              <td className='thimp'> {item.name}</td>
              <td>{item.per1 !== 0 ? item.per1.toFixed(2) + ' %' : '-'}</td>
              <td>{item.per2 !== 0 ? item.per2.toFixed(2) + ' %' : '-'}</td>
              <td>{item.per3 !== 0 ? item.per3.toFixed(2) + ' %' : '-'}</td>
              <td>{item.per4 !== 0 ? item.per4.toFixed(2) + ' %' : '-'}</td>
              <td>{item.per5 !== 0 ? item.per5.toFixed(2) + ' %' : '-'}</td>
             
              </>)}
              
              
            </tr>
            
             
          ))}
        </tbody>
        </table></div>
        </form>
        
      </div>
    </div>
</div>);
}

export default Viewuser