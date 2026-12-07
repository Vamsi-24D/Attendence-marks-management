import React ,{useState} from 'react'
import axios from 'axios';

const Results = () => {
  const [formData, setFormData] = useState({
    branch: '',
    year: '',
  });
  const [data, setData] = useState([
    { id: 1, name: "SELECT STUDENT", selectedValue: '' },
  ]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedSemester, setSelectedSemester] = useState('');
  const [selectedMidExam, setselectedMidExam] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const handleSemesterChange = (event) => {
    setSelectedSemester(event.target.value); 
    setSelectedSubject('');
    setselectedMidExam('');
  };
  const handleMidexamChange = (event) => {
    setselectedMidExam(event.target.value);
    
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
  const generateMidExams = (semester) => {
    const midExams = [];
    if (semester === '1') {
      for (let i = 1; i <= 3; i++) {
        midExams.push(`${i}`);
      }
    } else {
      
      for (let i = 1; i <= 2; i++) {
        midExams.push(`${i}`);
      }
    }
    return midExams;
  };

  const subjectsBySemester = {
    '1': generateSubjectCodes('1'),
    '3': generateSubjectCodes('3'),
    '4': generateSubjectCodes('4'),
    '5': generateSubjectCodes('5'),
    '6': generateSubjectCodes('6'),
  };
  const midExamsBySemester = {
    '1': generateMidExams('1'),
    '3': generateMidExams('3'),
    '4': generateMidExams('4'),
    '5': generateMidExams('5'),
    '6': generateMidExams('6'),
    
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

  // Mock question papers data (you should replace this with your actual data)
  

  
  const handleSubmit = async(e) => {
    if (formData.year==''||selectedSubject==''||formData.branch=='') {
      alert('please choose branch ,  subject code , semester');
    }
    else{
      e.preventDefault();
      try{
          const response = await axios.post('http://localhost:5000/fetchdet', formData);
          const fetchedPinnumbers = response.data.map(item => item.pinnumber);
          
          // Create new data array with the fetched pin numbers
          const updatedData = fetchedPinnumbers.map((pin, index) => ({
            id: index + 1,
            name: pin,
            
            selectedValue: '', 
          }));
          
          // Update the data state with the new array
          setData(updatedData);
          setIsSubmitted(true);   
      } catch (error) {
        console.error('Error during data fetch', error);
        alert('No students from this class are registered');
      }
    }
    
  };
  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  
  const handleUpload = async(e) => {
        try {
          const selectedValues = data.map((item) => ({
            pinnumber: item.name,
            present: item.selectedValue,
          }));
          await axios.post('http://localhost:5000/updateMidmarks',{
            attendanceData: selectedValues,
            sem: selectedSemester,
            mid: selectedMidExam,
            sub:selectedSubject
          });
          alert('Results updated successfully');
        } 
        catch (error) {
          console.error('Error updating results:', error);
          alert('Error updating results. Please try again.');
        }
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
          <div>{selectedSemester && (
            
             
            <select
              className='att3-input-row '
              id="midExam"
              value={selectedMidExam}
              onChange={handleMidexamChange}
              required
            >
            <option value="" disabled selected>Select Mid Exam</option>
              {midExamsBySemester[selectedSemester].map((midExam) => (
                <option key={midExam} value={midExam}>
                  Mid Exam {midExam}
                </option>
              ))}
            </select>
         
        )}</div>
        
          
          
          <button type="submit" class="submit-button p-lft" onClick={handleSubmit}>Submit</button>
         </div>
        </div>
        <div className=' dashb-table name1' >
        <form>
              <tbody className='table-text'>
              <tbody className='table-text'>
              <tr>
                <th>&nbsp;Student Pin Number&nbsp;</th>
                
                <th>&nbsp;Enter Marks&nbsp;</th>
              </tr>
              {data.map((item) => (
                <tr key={item.id}>
                  <th>{item.name}</th>
                  
                  <td>
                    <input type='number'
                      id={`branch_${item.id}`}
                      name={`branch_${item.id}`}
                      className="att-input-row"
                      value={item.selectedValue}
                      onChange={(e) => {
                        const newValue = Math.min(e.target.value); 
                        handleDropdownChange(item.id, newValue);}}
                    />
                      
                    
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
        </div>
      </div>
    </div>
  </div>
  )
}

export default Results;
