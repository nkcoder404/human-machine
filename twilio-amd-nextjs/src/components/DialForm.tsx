import React, { useState } from 'react';

const DialForm: React.FC = () => {
    const [targetNumber, setTargetNumber] = useState('');
    const [amdStrategy, setAmdStrategy] = useState('Twilio Native');
    
    const handleDial = async (e: React.FormEvent) => {
        e.preventDefault();
        // Call the API to initiate the call
        const response = await fetch('/api/dial', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ targetNumber, amdStrategy }),
        });

        if (response.ok) {
            // Handle successful call initiation
            console.log('Call initiated successfully');
        } else {
            // Handle error
            console.error('Failed to initiate call');
        }
    };

    return (
        <form onSubmit={handleDial}>
            <div>
                <label htmlFor="targetNumber">Target Number:</label>
                <input
                    type="tel"
                    id="targetNumber"
                    value={targetNumber}
                    onChange={(e) => setTargetNumber(e.target.value)}
                    required
                />
            </div>
            <div>
                <label htmlFor="amdStrategy">AMD Strategy:</label>
                <select
                    id="amdStrategy"
                    value={amdStrategy}
                    onChange={(e) => setAmdStrategy(e.target.value)}
                >
                    <option value="Twilio Native">Twilio Native</option>
                    <option value="Jambonz">Jambonz</option>
                    <option value="Hugging Face">Hugging Face</option>
                    <option value="Gemini Flash">Gemini Flash</option>
                </select>
            </div>
            <button type="submit">Dial Now</button>
        </form>
    );
};

export default DialForm;