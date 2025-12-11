import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getEvents } from '../services/api';

const Dashboard = () => {
    const [events, setEvents] = useState([]);
    const userRole = localStorage.getItem('role');

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const res = await getEvents();
                setEvents(res.data);
            } catch (err) {
                console.error(err);
            }
        };

        fetchEvents();
    }, []);

    return (
        <div>
            <h1>Dashboard</h1>
            {userRole === 'admin' && (
                <Link to="/create-user">
                    <button>Create User</button>
                </Link>
            )}
            <table>
                <thead>
                    <tr>
                        <th>Product Name</th>
                        <th>Title</th>
                        <th>Event Name</th>
                        <th>Time</th>
                    </tr>
                </thead>
                <tbody>
                    {events.map(event => (
                        <tr key={event._id}>
                            <td>{event.product?.name}</td>
                            <td>{event.product?.title}</td>
                            <td>{event.eventName}</td>
                            <td>{new Date(event.createdAt).toLocaleString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Dashboard;
