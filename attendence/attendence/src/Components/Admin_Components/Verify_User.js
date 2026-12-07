import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Verify_User = () => {
  const [users, setUsers] = useState([]);
  const [reloadKey, setReloadKey] = useState(0); // Added key for lt-sp div

  useEffect(() => {
    axios.get('http://localhost:5000/verifyusers')
      .then((response) => setUsers(response.data))
      .catch((error) => console.error('Error fetching user data', error));
  }, [reloadKey]); // Dependency on reloadKey state

  const handleAccept = (pinnumber) => {
    axios.post('http://localhost:5000/approveusers', { pinnumber })
      .then(response => {
        console.log('Response from server:', response.data);
        setReloadKey((prevKey) => prevKey + 1); 
        setUsers(prevUsers => prevUsers.filter(user => user.pinnumber !== pinnumber));
      })
      .catch(error => {
        console.error('Error making the request:', error);
      });
  };
  const handleDecline = (pinnumber) => {
    axios.post('http://localhost:5000/declineusers', { pinnumber })
      .then(response => {
        console.log('Response from server:', response.data);
        setReloadKey((prevKey) => prevKey + 1); 
        setUsers(prevUsers => prevUsers.filter(user => user.pinnumber !== pinnumber));
      })
      .catch(error => {
        console.error('Error making the request:', error);
      });
  };
  

  return (
    <div className="dashboard-header ext">
      {users.length === 0 ? (
       
        <h4> <br/><i><center> - No New Registrations - </center></i> <br/></h4>
      ) : (
        <div key={reloadKey} className='lt-sp'>
          {users.map((user, index) => (
            <div key={index} className='entire1'>
              <div>
                <p>Name:<b> {user.name} </b></p>
                <p>Pin-Number:<b> {user.pinnumber}</b></p>
                <p>E-Mail:<b> {user.email}</b></p>
              </div>
              <div>
                <p>Phone-Number:<b> {user.phonenumber}</b></p>
                <p>Parent's E-Mail:<b> {user.parentphonenumber}</b></p>
                <p>Branch:<b> {user.branch}</b></p>
              </div>
              <div>
                <input type="submit" className='valid-button' onClick={() => handleAccept(user.pinnumber)} value=' Accept ' /> <br />
                <input type="submit" className='invalid-button' value=' Decline ' onClick={() => handleDecline(user.pinnumber)} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Verify_User;
