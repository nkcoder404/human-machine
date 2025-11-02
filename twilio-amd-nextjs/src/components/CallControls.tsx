import React from 'react';

const CallControls: React.FC<{
  isCalling: boolean;
  onHangUp: () => void;
  callStatus: string;
}> = ({ isCalling, onHangUp, callStatus }) => {
  return (
    <div className="call-controls">
      <h2>Call Status: {callStatus}</h2>
      {isCalling ? (
        <button onClick={onHangUp}>Hang Up</button>
      ) : (
        <p>Not in a call</p>
      )}
    </div>
  );
};

export default CallControls;