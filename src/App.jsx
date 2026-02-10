import React from 'react';
import './App.css';

const Header = ({ surname }) => {
  return <h2 className="header-text">{surname}</h2>;
};

// Box Component
const Box = ({ subjectCode }) => {
  return (
    <div className="pink-box">
      <span className="box-text">{subjectCode}</span>
    </div>
  );
};

function App() {
  const data = {
    surname: "Jeric Lleyton Yabut",
    subjectCode: "C-PEITEL3"
  };

  return (
    <div className="main-wrapper">
      <Header surname={data.surname} />
      <Box subjectCode={data.subjectCode} />
    </div>
  );
}

export default App;