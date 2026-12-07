import React from 'react'
import logo from '../../Asserts/logo.png';
import logo1 from '../../Asserts/logo1.png';
import slider1 from '../../Asserts/slider1.jpg'
import slider2 from '../../Asserts/slider2.jpg'
import slider3 from '../../Asserts/slider3.jpg'
import slider4 from '../../Asserts/slider4.jpg'
import slider5 from '../../Asserts/5.jpg'
import slider6 from '../../Asserts/6.jpg'
import slider7 from '../../Asserts/7.jpg'
import slider8 from '../../Asserts/8.jpg'
import slider9 from '../../Asserts/9.jpg'
import slider10 from '../../Asserts/10.jpg'
import slider11 from '../../Asserts/11.jpg'
import { useNavigate } from 'react-router-dom';

const Homepage = () => {
    
const navigate = useNavigate();
  return (
    <><div className=' flex1 bg-he'>
    <img src={logo} alt="LOGO OF ANDHRA POLYTECHNIC KAKINADA" className='logo' />
    <div className='college-head' >
      <p className='college-head1'> ANDHRA POLYTECHNIC KAKINADA <small className='q-sm'> Estd.1947 </small></p>
   <center className='college-head2'> Affilitated to the State Board of Technical Education  , Vijayawada.</center></div>
    <img src={logo1} alt="LOGO OF ANDHRA POLYTECHNIC KAKINADA" className='logo' />
  </div>
 
  <div className=' width-sp'>
    <div className='flex bm'>
    <div><p className='homeh'> Andhra Polytechnic College Kakinada</p></div>
    <div className='flex'>
        <button className="submit-button1" onClick={() => navigate('/Login')}>Go&nbsp;to&nbsp;Login</button>
        <button className="submit-button1" onClick={() => navigate('/SignUp')}>Register</button>
        </div>
    </div>
    <hr/>
    <p className='homebh'> About Andhra Polytechnic </p>
    <marquee  behavior="slide" direction="up"  hspace="1">
            <p>Welcome to Andhra Polytechnic College, a prestigious institution offering diploma
               courses across 7 specialized branches,  committed
               to academic excellence and holistic development. Established with a vision
                to empower students with quality education, Andhra Polytechnic stands as a
               beacon of innovation and knowledge.Our colleges state-of-the-art 
               infrastructure, experienced faculty 
               nurtures talent and fosters growth. With a rich heritage of academic 
               achievements, we strive to impart practical learning and shape future leaders.</p>
                </marquee>
                <p className='homebh'> Explore Our Attendance Manager </p>
                <marquee  behavior="slide" direction="up"  hspace="1">
                
            <p>Efficiently track and manage attendance with our innovative Attendance Manager. 
              Designed specifically for Andhra Polytechnic, our system ensures streamlined attendance 
              recording, insightful analytics, and simplified monitoring for faculty and students.
                Faculty members streamline attendance recording and resultpostings effortlessly, while automated
                 alerts keep parents informed about their child's attendance. With features like email notifications
                  and printable letters forinadequate attendance,  fostering a collaborative environment focused on 
                  student success and well-being.</p>
                   </marquee>
                   <marquee  behavior="slide" direction="up"  hspace="1">
                <p className='homebh'> Campus Life in Images </p>
            
                   </marquee>      
                
            
                   <marquee  behavior="slide" direction="up"  hspace="1">
                   <center >
                <img className='img1' src={slider9} alt="q"/>
                <img className='img1' src={slider8} alt="q"/>
                <img className='img1' src={slider11} alt="q"/> 
                <img className='img1' src={slider6} alt="q"/>
                </center>
                </marquee>
                <marquee  behavior="slide" direction="up"  hspace="1">
                <center >
                <img className='img1' src={slider5} alt="q"/>
                <img className='img1' src={slider2} alt="q"/>
                <img className='img1' src={slider10} alt="q"/><br/>
                </center>
                </marquee>
                <marquee  behavior="slide" direction="up"  hspace="1">
                <center >
                <img className='img1' src={slider7} alt="q"/>
                <img className='img1' src={slider1} alt="q"/>
                <img className='img1' src={slider3} alt="q"/>
                <img className='img1' src={slider4} alt="q"/>
                </center>
                </marquee>  
                <br/>   <br/>                      
    </div>
    <marquee id="kkd"  behavior="alternate" direction="left" scrollamount="8"  >
              <b id="cw">ADDRESS : ANDHRA POLYTECHNIC,YANAM ROAD,JAGANNAICKPUR,KAKINADA-533002 . PH:0884-2376192 </b>
         </marquee>

    <footer>
             <center>Copyright © 2023  Attendance Manager . All Rights Reserved.</center>    
    </footer>
    </>
  )
}

export default Homepage