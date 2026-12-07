import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Usersemresults = ({ pinnumber }) => {
  const [results1, setResults1] = useState({});
  const [results2, setResults2] = useState({});
  const [selectedSemester, setSelectedSemester] = useState('1');

  const handleSemesterChange = (event) => {
    setSelectedSemester(event.target.value);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response1 = await axios.post('http://localhost:5000/getstusemmarks1', {
          pinnumber: pinnumber,
        });
        setResults1(response1.data);
        const response2 = await axios.post('http://localhost:5000/getstusemmarks2', {
          pinnumber: pinnumber,
        });
        setResults2(response2.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, [pinnumber]);

  const years = ['1', '3', '4', '5', '6'];

  const subjectsByYear = {
    '1': ['101', '102', '103', '104', '105', '106', '107', '108', '109', '110', '111'],
    '3': ['301', '302', '303', '304', '305', '306', '307', '308', '309'],
    '4': ['401', '402', '403', '404', '405', '406', '407', '408', '409'],
    '5': ['501', '502', '503', '504', '505', '506', '507', '508', '509'],
    '6': ['601'],
  };

  return (
    <div className='table1'>
      <div className='tab'>
        <div className='dashboard1'>
          <br />
          <h3>Results</h3>
          <div className='dashboard-text'>
            <div>
              <label htmlFor='semesterSelect'>Select Semester:</label>
              <select id='semesterSelect' className='att4-input-row' value={selectedSemester} onChange={handleSemesterChange}>
                {years.map((year) => (
                  <option key={year} value={year}>
                    Semester {year}
                  </option>
                ))}
              </select>
              <br />
              <table className='custom-table box-text ATT-table' id='table1'>
                <thead className='RES-WID'>
                  <tr>
                    <th>Subjects</th>
                    <th>Marks</th>
                    <th>During</th>
                  </tr>
                </thead>
                <tbody>
  {subjectsByYear[selectedSemester] &&
    subjectsByYear[selectedSemester].map((subject, index) => (
      <tr
        key={index}
        
      >
        <td >{subject}</td>
        <td style={{
          color:Number(results1[`s${subject}`]) < 35
              ? 'red'
              : Number(results2[`s${subject}`]) < 50
              ? 'red'
              : 'black',
        }}>{results2[`s${subject}`] || results1[`s${subject}`]}</td>
        <td style={{
          color:Number(results1[`s${subject}`]) < 35
              ? 'red'
              : Number(results2[`s${subject}`]) < 50
              ? 'red'
              : 'black',
        }}>{results1[`t${subject}`] || results2[`t${subject}`]}</td>
      </tr>
    ))}
</tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <br />
      <center>
        <button className='submit-button' onClick={() => window.print()}>
          Print Report Card
        </button>
      </center>
    </div>
  );
};

export default Usersemresults;
