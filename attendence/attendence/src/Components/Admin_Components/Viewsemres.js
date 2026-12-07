import React ,{useState} from 'react'
import axios from 'axios';

const Viewsemres = () => {
  const validSubjectCodes = [
    '101', '102', '103', '104', '105', '106',
    '301', '302', '303', '304', '305',
    '401', '402', '403', '404', '405',
    '501', '502', '503', '504', '505',
    '601'
  ];
  const [formData, setFormData] = useState({
    branch: '',
    year: '',
  });
  
  
  const [data, setData] = useState([
    { id: 1, name: "", per:"",mon:"" },
  ]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedSemester, setSelectedSemester] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const handleSemesterChange = (event) => {
    setSelectedSemester(event.target.value); 
    setSelectedSubject('');
  };
  
  const handleSubjectChange = (event) => {
    setSelectedSubject(event.target.value);
  };
  const generateSubjectCodes = (semester) => {
    const subjectCodes = [];
    if (semester === '1') {
      for (let i = 101; i <= 111; i++) {
        subjectCodes.push(i.toString());
      }
    } 
    else if (semester === '6') {
      subjectCodes.push(`${semester}0${1}`);
    } else {
      ;
      for (let i = 1; i <= 9; i++) {
        subjectCodes.push(`${semester}0${i}`);
      }
    }
    return subjectCodes;
  };
  
  const subjectsBySemester = {
    '1': generateSubjectCodes('1'),
    '3': generateSubjectCodes('3'),
    '4': generateSubjectCodes('4'),
    '5': generateSubjectCodes('5'),
    '6': generateSubjectCodes('6'),
  };
  const handleSubmit = async(e) => {
    if (formData.year==''||selectedSubject==''||formData.branch=='') {
      alert('please choose branch ,  subject code , semester');}
      else{
      if (!validSubjectCodes.includes(selectedSubject)) {
        try{
          const response = await axios.post('http://localhost:5000/admviewresults2', {
            formData,
            selectedSubject,}
            )
          
const fetchedData = response.data; 
const updatedData = fetchedData.map((item, index) => {
  return {
    id: index + 1,
    name: item.pinnumber,
    per: item.per,
    mon: item.mon,
  };})
  setData(updatedData);
  setIsSubmitted(true); 
}
      catch (error) {
        console.error('Error updating results:', error);
        alert('Error updating results. Please try again.');
      }
        // Prevent further execution
      }
      try{
        const response = await axios.post('http://localhost:5000/admviewresults1', {
        formData,
        selectedSubject,
      });
const fetchedData = response.data; 
const updatedData = fetchedData.map((item, index) => {
  return {
    id: index + 1,
    name: item.pinnumber,
    per: item.per,
    mon: item.mon,
  };
});
     setData(updatedData);
     setIsSubmitted(true); 
      } catch (error) {
        console.error('Error during data fetch', error);
      }
    }
    
  };
  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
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
            className='att3-input-row' 
            id="semester"
            value={selectedSemester}
            onChange={handleSemesterChange}
            required
          >
            <option value="" disabled selected>Select Semester</option>
            <option value='1'>Year 1</option>
            <option value='3'>Semester 3</option>
            <option value='4'>Semester 4</option>
            <option value='5'>Semester 5</option>
            <option value='6'>Semester 6</option>
           
          </select>
  
          <div>{selectedSemester && (
            
             
              <select
                className='att3-input-row '
                id="subject"
                value={selectedSubject}
                onChange={handleSubjectChange}
                required
              >
              <option value="" disabled selected>Select Subject Code</option>
                {subjectsBySemester[selectedSemester].map((subjectCode) => (
                  <option key={subjectCode} value={subjectCode}>
                    {subjectCode}
                  </option>
                ))}
              </select>
           
          )}</div>
          
          <button type="submit" class="submit-button p-lft" onClick={handleSubmit}>Submit</button>
         </div>
        </div>
        <div className=' dashb-table name1' >
        {isSubmitted && (
        <form>
              <tbody className='table-text'>
              <tbody className='table-text'>
              <tr>
                <th>&nbsp;Student Pin Number&nbsp;</th>
                
                <th>&nbsp;Marks Secured&nbsp;</th>
                <th>&nbsp;During&nbsp;</th>
              </tr>
              {data.map((item) => (
                <tr key={item.id} style={{ color: 
                  (validSubjectCodes.includes(selectedSubject) && parseInt(item.per) < 35) ||
                  (!validSubjectCodes.includes(selectedSubject) && parseInt(item.per) < 50)
                  ? 'red' : 'black'
                }}>
                  <th>{item.name}</th>
                  <td>{item.per}</td>
                  <td>{item.mon}</td>
                </tr>
              ))}
            </tbody>
              </tbody>
              <br />
          
           
            </form>)}
        </div>
      </div>
    </div>
  </div>
  )
}

export default Viewsemres