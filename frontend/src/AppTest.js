import React from 'react';

function AppTest() {
  React.useEffect(() => {
    console.log('AppTest mounted successfully');
  }, []);

  return (
    <div style={{ 
      fontFamily: 'Arial, sans-serif', 
      padding: '20px', 
      backgroundColor: '#f0f0f0',
      minHeight: '100vh'
    }}>
      <h1 style={{ color: '#1d5e3f' }}>✓ BUZA React App is Loading!</h1>
      <p>Frontend is working correctly.</p>
      <p style={{ marginTop: '20px' }}>
        <a href="http://localhost:5000/api/vendors" style={{ color: '#1d5e3f' }}>
          Click here to test API
        </a>
      </p>
    </div>
  );
}

export default AppTest;
