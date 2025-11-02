import React, { useEffect, useState } from 'react';
import { fetchCallHistory } from '../services/apiClient';

const CallHistory: React.FC = () => {
    const [callHistory, setCallHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadCallHistory = async () => {
            try {
                const history = await fetchCallHistory();
                setCallHistory(history);
            } catch (err) {
                setError('Failed to load call history');
            } finally {
                setLoading(false);
            }
        };

        loadCallHistory();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div>
            <h2>Call History</h2>
            <table>
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Target Number</th>
                        <th>AMD Strategy</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {callHistory.map((call) => (
                        <tr key={call.id}>
                            <td>{new Date(call.date).toLocaleString()}</td>
                            <td>{call.targetNumber}</td>
                            <td>{call.amdStrategy}</td>
                            <td>{call.status}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default CallHistory;