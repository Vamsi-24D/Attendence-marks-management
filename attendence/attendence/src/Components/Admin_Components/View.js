import React, { useState } from 'react';
import '../../App.css';
import Viewuser from './Viewuser';
import Viewatt from './Viewatt';
import Viewsemres from './Viewsemres';

const View = () => {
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
                  Mid Exam Results 
                </button>
                <button
                  className={`dashboard-button ${activeTab === 'Result' ? 'active' : ''}`}
                  onClick={() => handleTabSelect('Result')}
                  style={{ background: activeTab === 'Result' ? ' #012641' : 'white' ,
                   color: activeTab === 'Result' ? ' white ' : 'black' }}
                >
                  Semester Results 
                </button>
              </div>
            </div>
          </div>
        </div>
        <br/>
        <div className="data-table2">
          {activeTab === 'attendance' ? <Viewuser /> : null}
          {activeTab === 'Results' ? <Viewatt/> : null}
          {activeTab === 'Result' ? <Viewsemres/> : null}
        </div>
      </div>
    );
}

export default View