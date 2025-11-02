import React from 'react';
import DialForm from '../components/DialForm';
import CallHistory from '../components/CallHistory';
import AMDSelector from '../components/AMDSelector';

const HomePage = () => {
  return (
    <div>
      <h1>Welcome to the Advanced Answering Machine Detection App</h1>
      <AMDSelector />
      <DialForm />
      <CallHistory />
    </div>
  );
};

export default HomePage;