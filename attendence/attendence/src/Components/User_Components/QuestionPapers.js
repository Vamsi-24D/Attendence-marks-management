import { useState, useEffect } from 'react';
import React from 'react';
import axios from 'axios';

const QuestionPapers = ({ pinnumber }) => {
  const [results1Data1, setResults1Data1] = useState({
    s101: '',s102: '',s103: '',s104: '',s105: '',s106: '',s107: '',s108: '',s109: '',s110: '',s111: '',
  });
  const [results2Data1, setResults2Data1] = useState({
    s101: '',s102: '',s103: '',s104: '',s105: '',s106: '',s107: '',s108: '',s109: '',s110: '',s111: '',
  });
  const [results3Data1, setResults3Data1] = useState({
    s101: '',s102: '',s103: '',s104: '',s105: '',s106: '',s107: '',s108: '',s109: '',s110: '',s111: '',
  });
  const [results1Data3, setResults1Data3] = useState({
    s301: '',s302: '',s303: '',s304: '',s305: '',s306: '',s307: '',s308: '',s309: '',
  });
  const [results2Data3, setResults2Data3] = useState({
    s301: '',s302: '',s303: '',s304: '',s305: '',s306: '',s307: '',s308: '',s309: '',
  });
  const [results1Data4, setResults1Data4] = useState({
    s401: '',s402: '', s403: '',s404: '',s405: '',s406: '',s407: '',s408: '',s409: ''
  });
  const [results2Data4, setResults2Data4] = useState({
    s401: '',s402: '', s403: '',s404: '',s405: '',s406: '',s407: '',s408: '',s409: ''
  });
  const [results1Data5, setResults1Data5] = useState({
    s501: '',s502: '',s503:'',s504: '',s505: '',s506: '',s507: '',s508: '',s509: ''
  });
  const [results2Data5, setResults2Data5] = useState({
    s501: '',s502: '',s503:'',s504: '',s505: '',s506: '',s507: '',s508: '',s509: ''
  });
  const [results1Data6, setResults1Data6] = useState({s601: ''
  });
  const [results2Data6, setResults2Data6] = useState({s601: ''
  });

  const handlePrint = () => {
    window.print(); 
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response1 = await axios.post('http://localhost:5000/getMidmarks', {
          pinnumber: pinnumber,
          sem: 1,
          mid: 1,
        });
        setResults1Data1(response1.data);
        const response2 = await axios.post('http://localhost:5000/getMidmarks', {
          pinnumber: pinnumber,
          sem: 1,
          mid: 2,
        });
        setResults2Data1(response2.data);
        const response3 = await axios.post('http://localhost:5000/getMidmarks', {
          pinnumber: pinnumber,
          sem: 1,
          mid: 3,
        });
        setResults3Data1(response3.data);
        const response4 = await axios.post('http://localhost:5000/getMidmarks', {
          pinnumber: pinnumber,
          sem: 3,
          mid: 1,
        });
        setResults1Data3(response4.data);
        const response5 = await axios.post('http://localhost:5000/getMidmarks', {
          pinnumber: pinnumber,
          sem: 3,
          mid: 2,
        });
        setResults2Data3(response5.data);
        const response6 = await axios.post('http://localhost:5000/getMidmarks', {
          pinnumber: pinnumber,
          sem: 4,
          mid: 1,
        });
        setResults1Data4(response6.data);
        const response7 = await axios.post('http://localhost:5000/getMidmarks', {
          pinnumber: pinnumber,
          sem: 4,
          mid: 2,
        });
        setResults2Data4(response7.data);
        const response8 = await axios.post('http://localhost:5000/getMidmarks', {
          pinnumber: pinnumber,
          sem: 5,
          mid: 1,
        });
        setResults1Data5(response8.data);
        const response9 = await axios.post('http://localhost:5000/getMidmarks', {
          pinnumber: pinnumber,
          sem: 5,
          mid: 2,
        });
        setResults2Data5(response9.data);
        const response10 = await axios.post('http://localhost:5000/getMidmarks', {
          pinnumber: pinnumber,
          sem: 6,
          mid: 1,
        });
        setResults1Data6(response10.data);
        const response11 = await axios.post('http://localhost:5000/getMidmarks', {
          pinnumber: pinnumber,
          sem: 6,
          mid: 2,
        });
        setResults2Data6(response11.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, [pinnumber]);

  const years = ['1', '3', '4', '5','6'];

  const midExamsByYear = {
    '1': ['1', '2', '3'],
    '3': ['1', '2'],
    '4': ['1', '2'],
    '5': ['1', '2'],
    '6': ['1', '2']
  };

  const subjectsByYear = {
    '1': ['101', '102', '103', '104', '105', '106', '107', '108', '109', '110', '111'],
    '3': ['301', '302', '303', '304', '305', '306', '307', '308', '309'],
    '4': ['401', '402', '403', '404', '405', '406', '407', '408', '409'],
    '5': ['501', '502', '503', '504', '505', '506', '507', '508', '509'],
    '6': ['601',]
  };

  return (
    <div className='table1'>
      <div className='tab'>
        <div className='dashboard1'>
          <br />
          <h3>Results</h3>

          <div className=' dashboard-text'>
            {years.map((year) => (
              <div key={year}>
                <table className='custom-table box-text ATT-table' id='table1'>
                  <thead className='RES-WID'>
                    <tr>
                      <th className='res-th'>Semester {year}</th>
                      {subjectsByYear[year] &&
                        subjectsByYear[year].map((subject, index) => (
                          <th className='res-th2' key={index}>
                            {subject}
                          </th>
                        ))}
                    </tr>
                  </thead>
                  <tbody>
  {midExamsByYear[year] &&
    midExamsByYear[year].map((midExam, index) => (
      <tr key={index}>
        <td>Mid Exam {midExam}</td>
        {subjectsByYear[year] &&
          subjectsByYear[year].map((subject, index) => (
            <td key={index} className='txt'>
              {year === '1' && midExam === '1' && results1Data1[`s${subject}`]}
              {year === '1' && midExam === '2' && results2Data1[`s${subject}`]}
              {year === '1' && midExam === '3' && results3Data1[`s${subject}`]}
              {year === '3' && midExam === '1' && results1Data3[`s${subject}`]}
              {year === '3' && midExam === '2' && results2Data3[`s${subject}`]}
              {year === '4' && midExam === '1' && results1Data4[`s${subject}`]}
              {year === '4' && midExam === '2' && results2Data4[`s${subject}`]}
              {year === '5' && midExam === '1' && results1Data5[`s${subject}`]}
              {year === '5' && midExam === '2' && results2Data5[`s${subject}`]}
              {year === '6' && midExam === '1' && results1Data6[`s${subject}`]}
              {year === '6' && midExam === '2' && results2Data6[`s${subject}`]}
            </td>
          ))}
      </tr>
    ))}
</tbody>
                  <br />
                </table>
              </div>
            ))}
          </div>
        </div>
      </div>
      <center>
      <button className='submit-button' onClick={handlePrint}>Print Mid Exam Report Card</button>
      </center>
    </div>
  );
};

export default QuestionPapers;
