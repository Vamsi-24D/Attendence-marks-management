import React, { useState ,useEffect} from 'react';
import '../../App.css';
import axios from 'axios';

const AttendanceAndResults =({ pinnumber }) => {
  const [attendanceData, setAttendanceData] = useState({
    m1: '', m2: '', m3: '', m4: '', m5: '', m6: '', m7: '', m8: '', m9: '', m10: '',
    m11: '', m12: '', m13: '', m14: '', m15: '', m16: '', m17: '', m18: '', m19: '', m20: '',
    m21: '', m22: '', m23: '', m24: '', m25: '', m26: '', m27: '', m28: '', m29: '', m30: '',
    m31: '', m32: '', m33: '', m34: '', m35: '', m36: ''
  });
  const handlePrint = () => {
    window.print(); 
  };
  useEffect(() => {
    
    const fetchData = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/getstuattendance/${pinnumber}`);
        setAttendanceData(response.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };


    fetchData();
  }, [pinnumber]);
  const renderAttendanceCell = (value) => {
    const numericValue = parseInt(value);
    if (!value || numericValue < 65) {
      return <td style={{ color: 'red' }}>{value || '-'}</td>;
    }
    else if (numericValue < 75) {
      return <td style={{ color: 'orange' }}>{value}</td>;
    }
    else{
      return <td style={{ color: 'green' }}>{value}</td>;
    }
  };
  const calculateAverage = (choice) => {let firstTwelveMonths = 0;
     var months;
    if (choice === 1) {
       months = [
        'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9', 'm10', 'm11', 'm12'
      ];
  
      for (const month of months) {
        // Treat null values as 0
        const attendanceValue = attendanceData[month] ? parseInt(attendanceData[month]) : 0;
        firstTwelveMonths += attendanceValue;
      }
  
      const total = firstTwelveMonths / 12;
      return total.toFixed(2);
    }
    else{
    if (choice === 2) {
       months = [
         'm13', 'm14', 'm15', 'm16', 'm17', 'm18'
      ];}
      if (choice === 3) {
         months = [
            'm19', 'm20', 'm21', 'm22','m23', 'm24'
        ];}
        if (choice === 4) {
          months = [
             'm25', 'm26', 'm27', 'm28','m29', 'm30'
         ];}
         if (choice === 5) {
          months = [
             'm31', 'm32', 'm33', 'm34','m35', 'm36'
         ];}
      for (const month of months) {
        // Treat null values as 0
        const attendanceValue = attendanceData[month] ? parseInt(attendanceData[month]) : 0;
        firstTwelveMonths += attendanceValue;
      }
  
      const total = firstTwelveMonths / 6;
      return total.toFixed(2);
    }
       };
  
  

  return (
    <div className='table1'>
      <div className='tab'>
        <div className='dashboard1'>
        <br/><h4><b>Attendance</b><br/></h4>
              <table className="custom-table box-text ATT-table" id='table1'>
                <tbody>
                  <tr>
                    <th  className='res-th2' >Year/Months</th>
                    <th  className='res-th2' >M1</th>
                    <th  className='res-th2' >M2</th>
                    <th  className='res-th2' >M3</th>
                    <th  className='res-th2' >M4</th>
                    <th  className='res-th2' >M5</th>
                    <th  className='res-th2' >M6</th>
                    <th  className='res-th2' >M7</th>
                    <th  className='res-th2' >M8</th>
                    <th  className='res-th2' >M9</th>
                    <th  className='res-th2' >M10</th>
                    <th  className='res-th2' >M11</th>
                    <th  className='res-th2' >M12</th>
                    <th  className='res-th2' >Total</th>
                  </tr>
                  <tr>
                    <th>Year 1</th>
                    {renderAttendanceCell(attendanceData.m1)}
                    {renderAttendanceCell(attendanceData.m2)}
                    {renderAttendanceCell(attendanceData.m3)}
                    {renderAttendanceCell(attendanceData.m4)}
                    {renderAttendanceCell(attendanceData.m5)}
                    {renderAttendanceCell(attendanceData.m6)}
                    {renderAttendanceCell(attendanceData.m7)}
                    {renderAttendanceCell(attendanceData.m8)}
                    {renderAttendanceCell(attendanceData.m9)}
                    {renderAttendanceCell(attendanceData.m10)}
                    {renderAttendanceCell(attendanceData.m11)}
                    {renderAttendanceCell(attendanceData.m12)}
                    {renderAttendanceCell(calculateAverage(1))}
                  </tr>
                  </tbody>
                  </table>
                  <br/> 
              <table className="custom-table box-text ATT-table" id='table1'>
                  <tbody>
                  <tr>
                    <th  className='res-th2' >Semesters/Months</th>
                    <th  className='res-th2' >M1</th>
                    <th  className='res-th2' >M2</th>
                    <th  className='res-th2' >M3</th>
                    <th  className='res-th2' >M4</th>
                    <th  className='res-th2' >M5</th>
                    <th  className='res-th2' >M6</th>
                    <th  className='res-th2' >Sem Total</th>
                    </tr>
                  <tr>
                    <th>Semester 3</th>
                    {renderAttendanceCell(attendanceData.m13)}
                    {renderAttendanceCell(attendanceData.m14)}
                    {renderAttendanceCell(attendanceData.m15)}
                    {renderAttendanceCell(attendanceData.m16)}
                    {renderAttendanceCell(attendanceData.m17)}
                    {renderAttendanceCell(attendanceData.m18)}
                    {renderAttendanceCell(calculateAverage(2))}
                  </tr>
                  <tr>
                    <th>Semester 4</th>
                    {renderAttendanceCell(attendanceData.m19)}
                    {renderAttendanceCell(attendanceData.m20)}
                    {renderAttendanceCell(attendanceData.m21)}
                    {renderAttendanceCell(attendanceData.m22)}
                    {renderAttendanceCell(attendanceData.m23)}
                    {renderAttendanceCell(attendanceData.m24)}
                    {renderAttendanceCell(calculateAverage(3))}
                  </tr>
                  
                  <tr>
                    <th>Semester 5</th>
                    {renderAttendanceCell(attendanceData.m25)}
                    {renderAttendanceCell(attendanceData.m26)}
                    {renderAttendanceCell(attendanceData.m27)}
                    {renderAttendanceCell(attendanceData.m28)}
                    {renderAttendanceCell(attendanceData.m29)}
                    {renderAttendanceCell(attendanceData.m30)}
                    {renderAttendanceCell(calculateAverage(4))}
                  </tr>
                  <tr>
                    <th>Semester 6</th>
                    {renderAttendanceCell(attendanceData.m31)}
                    {renderAttendanceCell(attendanceData.m32)}
                    {renderAttendanceCell(attendanceData.m33)}
                    {renderAttendanceCell(attendanceData.m34)}
                    {renderAttendanceCell(attendanceData.m35)}
                    {renderAttendanceCell(attendanceData.m36)}
                    {renderAttendanceCell(calculateAverage(5))}
                 </tr>
               </tbody>
             </table>
          
         
          <br />
        </div>
      </div>
      <center>
      <button className='submit-button' onClick={handlePrint}>Print Attendance Report</button>
      </center>
    </div>
  );
};

export default AttendanceAndResults;
