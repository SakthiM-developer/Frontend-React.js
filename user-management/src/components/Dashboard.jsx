import { useEffect, useState } from "react";
import { getDashboardData } from "../services/DashboardService";
import { useNavigate } from 'react-router-dom';
import './Dashboard.css'
import { deleteMember } from "../services/AddMemberService";

function Dashboard() {

    const navigate = useNavigate();
    const [dashboard, setDashboard] = useState({

        content: [],
        totalElements: 0,
        totalPages: 0,
        number: 0,
        size: 10
    })
    useEffect(() => { handleLogin(); }, []);
    const handleLogin = async () => {

        try {
            const result = await getDashboardData();
            console.log('result ', result);
            setDashboard(result);
        } catch (error) {

        }
    }

    const addMemberDetail = () => {
        navigate('/app/addmember');
    };


    const deleteMemberDetails = async (user) => {
        
        const userId = user.userId;

        console.log('userId', userId);
        try {
            const result = await deleteMember(userId);

            console.log('member details deleted', result);

            alert('Member details deleted successfully!');
            navigate('/dashboard');

        } catch (error) {
            console.error('delete member failed:', error);
            setError(error.message || 'Failed to delete member');
        } finally {
            
        }
    };

    return (
        <div className="dashboard-container">

            <div className="dashboard-header">
                <h2>Welcome to Dashboard</h2>
                <p>Here's what's happening with your users today.</p>
            </div>

            <div>
                <button type="button" name="addmember" className="addmember-btn" onClick={addMemberDetail}>Add Member</button>
            </div>
           
<div className="dashboard-stats">

                <div className="stat-card">
                    <i className="fa-solid fa-users"></i> Total Users
                    <h2>247</h2>
                </div>

                <div className="stat-card">
                    <i className="fa-solid fa-user-check"></i> Active Users
                    <h2>154</h2>
                </div>

                <div className="stat-card">
                    <i className="fa-solid fa-user-slash"></i> Inactive Users
                    <h2>93</h2>
                </div>
            </div>
            

            <div className="recent-users">
                <h3>Recent Users</h3>

                <div className="table-wrapper">
                    <table className="user-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Status</th>
                                <th>Gender</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {dashboard.content.map((user, index) => (

                                
                                <tr key={user.email || index}>
                                    <td>{user.firstName} {user.lastName}</td>
                                    <td>{user.email}</td>
                                    <td>{user.role}</td>
                                    <td>
                                        <span className={`status-badge ${user.active === 'true'
                                            ? 'status-active'
                                            : 'status-inactive'
                                            }`}>
                                            {user.active === 'true' ? 'Active' : 'Inactive'}
                                        </span>
                                    </td>
                                    <td>{user.gender}</td>
                                    <td>
                                        <i
                                            className="fa-solid fa-pen-to-square action-icon edit-icon"
                                            onClick={() => addMemberDetail(user)}
                                        ></i>
                                        <i className="fa-solid fa-trash action-icon delete-icon"
                                        onClick={() => deleteMemberDetails(user)}></i>
                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );

}

export default Dashboard;