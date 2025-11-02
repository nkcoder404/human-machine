import React from 'react';

const amdStrategies = [
    { value: 'twilio_native', label: 'Twilio Native AMD' },
    { value: 'jambonz', label: 'Jambonz SIP AMD' },
    { value: 'hugging_face', label: 'Hugging Face Model' },
    { value: 'gemini', label: 'Google Gemini Flash' },
];

interface AMDSelectorProps {
    selectedStrategy: string;
    onStrategyChange: (strategy: string) => void;
}

const AMDSelector: React.FC<AMDSelectorProps> = ({ selectedStrategy, onStrategyChange }) => {
    return (
        <div>
            <label htmlFor="amd-strategy">Select AMD Strategy:</label>
            <select
                id="amd-strategy"
                value={selectedStrategy}
                onChange={(e) => onStrategyChange(e.target.value)}
            >
                {amdStrategies.map((strategy) => (
                    <option key={strategy.value} value={strategy.value}>
                        {strategy.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default AMDSelector;