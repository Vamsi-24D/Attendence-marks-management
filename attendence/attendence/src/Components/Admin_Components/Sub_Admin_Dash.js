import React, { useState } from 'react';
import '../../App.css';
import UploadQuestionPapers from './UploadQuestionPapers';
import Relevestudents from './Relevestudents';

const Sub_Admin_Dash = () => {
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
                  Monthly Attendance 
                </button>
                <button
                  className={`dashboard-button ${activeTab === 'Results' ? 'active' : ''}`}
                  onClick={() => handleTabSelect('Results')}
                  style={{ background: activeTab === 'Results' ? ' #012641' : 'white' ,
                   color: activeTab === 'Results' ? ' white ' : 'black' }}
                >
                  Annual Attendance 
                </button>
              </div>
            </div>
          </div>
        </div>
        <br/>
        <div className="data-table2">
          {activeTab === 'attendance' ? <UploadQuestionPapers /> : null}
          {activeTab === 'Results' ? <Relevestudents/> : null}
        </div>
      </div>
    );
}

export default Sub_Admin_Dash;