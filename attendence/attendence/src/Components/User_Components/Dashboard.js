import { FaUser } from 'react-icons/fa';
import { useLocation } from 'react-router-dom';
import React, { useState ,useEffect} from 'react';
import '../../App.css';
import AttendanceAndResults from './AttendanceAndResults';
import QuestionPapers from './QuestionPapers';
import logo1 from '../../Asserts/logo1.png';
import logo from '../../Asserts/logo.png';
import { useNavigate } from 'react-router-dom';
import Usersemresults from './Usersemresults';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('attendanceAndResults');
  const location = useLocation();
   
  const navigate = useNavigate();

  const logout =() =>{
    const confirmLogout = window.confirm('Do you want to logout?');

    if (confirmLogout) {
     navigate('/');
    } else {
      
    }
  }
  
  const handleTabSelect = (tab) => {
    setActiveTab(tab);
  };

  

  return (
    <>
    <div className=' flex1 bg-he'>
        <img src={logo} alt="LOGO OF ANDHRA POLYTECHNIC KAKINADA" className='logo' />
        <div className='college-head' >
          <p className='college-head1'> ANDHRA POLYTECHNIC KAKINADA <small className='q-sm'> Estd.1947 </small></p>
       <center className='college-head2'> Affilitated to the State Board of Technical Education  , Vijayawada.</center></div>
        <img src={logo1} alt="LOGO OF ANDHRA POLYTECHNIC KAKINADA" className='logo' />
      </div>
    <div className="dashboard-container">
      <div className="dashboard">
        <div className="dashboard-header">
         <div className="flex">
            <h4 color='white'>Dashboard</h4>
            <div className='flex '>
              <big class="st-name">{location.state.userData.name.toString().replace(/\s/g, "\u00A0")}</big>
              <span className="user-circle">
                <FaUser className="user-icon" />
              </span>
            </div>
          </div>
          <div className='flex'>
            <div className="dashboard-buttons flex">
              <button
                className={`dashboard-button ${activeTab === 'attendanceAndResults' ? 'active' : ''}`}
                onClick={() => handleTabSelect('attendanceAndResults')}
                style={{ background: activeTab === 'attendanceAndResults' ? '#012641' : 'white' ,
                color: activeTab === 'attendanceAndResults' ? ' white ' : 'black' }}
              >
                Attendance 
              </button>
              <button
                className={`dashboard-button ${activeTab === 'question' ? 'active' : ''}`}
                onClick={() => handleTabSelect('question')}
                style={{ background: activeTab === 'question' ? ' #012641' : 'white' ,
                color: activeTab === 'question' ? ' white ' : 'black' }}
              >
                 MidExam Results
              </button>
              <button
                className={`dashboard-button ${activeTab === 'questions' ? 'active' : ''}`}
                onClick={() => handleTabSelect('questions')}
                style={{ background: activeTab === 'questions' ? ' #012641' : 'white' ,
                color: activeTab === 'questions' ? ' white ' : 'black' }}
              >
                 Semester Results
              </button>
              <button
                className={`dashboard-button`}
                onClick={logout}
              >
                Log Out
              </button>
            </div>
            
          </div>
            
        </div>
      </div>
      <br/>
      <div className="data-table">
        <div className='entire2'>
          <div>
                <p>Name:<b> {location.state.userData.name} </b></p>
                <p>Pin-Number:<b> {location.state.userData.pinnumber}</b></p>
                <p>E-Mail:<b> {location.state.userData.email}</b></p>
                </div>
                <div>
                <p>Phone-Number:<b> {location.state.userData.phonenumber}</b></p>
                <p>Parent's E-Mail:<b> {location.state.userData.parentphonenumber}</b></p>
                <p>Branch:<b> {location.state.userData.branch}</b></p>
                </div>
                </div>
        {activeTab === 'attendanceAndResults' ? <AttendanceAndResults pinnumber={location.state.userData.pinnumber} /> : null}
        {activeTab === 'question' ? <QuestionPapers pinnumber={location.state.userData.pinnumber}/> : null}
        {activeTab === 'questions' ? <Usersemresults pinnumber={location.state.userData.pinnumber}/> : null}
      </div>
    </div>
    </>
  );
}

export default Dashboard;
