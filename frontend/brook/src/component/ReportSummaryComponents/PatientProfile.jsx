import React from 'react';

const PatientProfile = () => {
  return (
    /* Left Sidebar - Patient Info */
    <div className="patient-profile-container">
        <div className="patient-profile-header">
            <h3 className="patient-info">Name: MeganFox</h3>
            <h3 className="patient-info">Age: 30</h3>
            <h3 className="patient-info">ID: 928645</h3>
        </div>

        <div className="patient-details">
          <div className='patient-profile'>
            <img 
              src="/profile.svg" 
              alt="Patient" 
              className="patient-profile-img" 
              width={100} 
              height={100} 
            />
            <h3 className='patient-gender'>Female</h3>
          </div>

            <div className='patient-personal-details'>
              <h3 className="patient-section-title">PERSONAL INFORMATION</h3>
              <p className="section-content">Keerth, CRS 20 Nettavam<br /> Nevada, USA</p>
              <h3 className="patient-section-title">CONTACT DETAILS</h3>
              <p className="section-content">Phone: 9895977456<br />Email: meganfox123@gmail.com</p>
              
              <div className="last-visited">
                <p>Last Visited 31st Nov 2024</p>
                <p>14 Days ago</p>
              </div>
            </div>
        </div>
    </div>
  );
}

export default PatientProfile;
