import { FaSearch, FaUser } from 'react-icons/fa';
import React, { useState } from 'react';
import '../../App.css';
import Results from './Results';
import Attendance from './Attendance';
import Semresults from './Semresults';

const Sub_Admin_Dashboard = () => {
  const [activeTab, setActiveTab] = useState('attendance');

  
  const handleTabSelect = (tab) => {
    setActiveTab(tab);
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard">
        <div className="dashboard-header">
          
          <div className='flex'>
            <div className="dashboard-buttons flex">
              <button
                className={`dashboard-button ${activeTab === 'attendance' ? 'active' : ''}`}
                onClick={() => handleTabSelect('attendance')}
                style={{ background: activeTab === 'attendance' ? '#012641' : 'white' ,
                color: activeTab === 'attendance' ? ' white ' : 'black' }}
              >
                Attendance 
              </button>
              
              <button
                className={`dashboard-button ${activeTab === 'Results' ? 'active' : ''}`}
                onClick={() => handleTabSelect('Results')}
                style={{ background: activeTab === 'Results' ? ' #012641' : 'white' ,
                 color: activeTab === 'Results' ? ' white ' : 'black' }}
              >
                MidExam Results
              </button>
              <button
                className={`dashboard-button ${activeTab === 'Result' ? 'active' : ''}`}
                onClick={() => handleTabSelect('Result')}
                style={{ background: activeTab === 'Result' ? ' #012641' : 'white' ,
                 color: activeTab === 'Result' ? ' white ' : 'black' }}
              >
               Semester&nbsp;Results
              </button>
            </div>
          </div>
        </div>
      </div>
      <br/>
      <div className="data-table2">
        {activeTab === 'attendance' ? <Attendance/> : null}
        {activeTab === 'Results' ? <Results/> : null}
        {activeTab === 'Result' ? <Semresults/> : null}
      </div>
    </div>
  );
}

export default Sub_Admin_Dashboard;
