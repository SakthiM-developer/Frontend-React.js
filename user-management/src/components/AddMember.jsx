
import { useState } from "react";
import { addMember } from "../services/AddMemberService";
import { useNavigate } from 'react-router-dom';
import { useEffect } from "react";
import "./AddMember.css";

import { useLocation} from 'react-router-dom';

function AddMember() {
    const navigate = useNavigate();
    const initialMember = {
        userId: 0,
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        gender: '',
        role: '',
        active: ''
    };

    const location = useLocation();

    const [member, setMember] = useState(initialMember);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

     useEffect(() => {
        if (location.state?.member) {
            setMember(location.state.member);
        }
    }, [location.state]);
    // Handle all input changes
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setMember(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    // Submit member details
    const submission = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError('');

            console.log('Member details:', member);
            const requestData = {
                ...member,
            };

            const result = await addMember(requestData);

            console.log('Add Member Result:', result);

            alert('Member added successfully!');

            setMember(initialMember);
            navigate('/app/dashboard');

        } catch (error) {
            console.error('Add member failed:', error);
            setError(error.message || 'Failed to add member');
        } finally {
            setLoading(false);
        }
    };

    // Reset form
    const handleCancel = () => {
        setMember(initialMember);
        setError('');
    };

    return (
        <div className="add-member-container">
            <div className="add-member-card">

                <div className="add-member-header">
                    <h3> {member.userId != 0 ? 'Update Customer Details' : 'Add User Details'} </h3>
                </div>

                <form className="add-member-form" onSubmit={submission}>

                    <div className="form-group">
                        <label className="form-label">First Name</label>
                        <input
                            type="text"
                            name="firstName"
                            className="form-control"
                            value={member.firstName}
                            onChange={handleChange}
                            required
                            placeholder="Enter first name"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Last Name</label>
                        <input
                            type="text"
                            name="lastName"
                            className="form-control"
                            value={member.lastName}
                            onChange={handleChange}
                            placeholder="Enter last name"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            className="form-control"
                            value={member.email}
                            onChange={handleChange}
                            required
                            placeholder="Enter email address"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Phone Number</label>
                        <input
                            type="tel"
                            name="phone"
                            className="form-control"
                            value={member.phone}
                            onChange={handleChange}
                            required
                            placeholder="Enter phone number"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Select Role</label>
                        <select
                            className="form-select"
                            name="role"
                            value={member.role}
                            onChange={handleChange}
                            required
                        >
                            <option value="">-- Select Role --</option>
                            <option value="Admin">Admin</option>
                            <option value="Manager">Manager</option>
                            <option value="USER">User</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Select Gender</label>
                        <select
                            className="form-select"
                            name="gender"
                            value={member.gender}
                            onChange={handleChange}
                            required
                        >
                            <option value="">-- Select Gender --</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Active Status</label>

                        <div className="active-checkbox-group">
                            <input
                                type="checkbox"
                                className="active-checkbox"
                                name="active"
                                checked={member.active}
                                onChange={handleChange}
                            />

                            <span className="active-label">
                                {member.active ? 'Active' : 'Inactive'}
                            </span>
                        </div>
                    </div>

                    {error && <p className="error-message">{error}</p>}

                    <div className="form-actions">
                        <button
                            type="button"
                            className="btn-cancel"
                            onClick={handleCancel}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="btn-submit"
                            disabled={loading}
                        >
                            {loading
                                ? 'Saving...'
                                : member.userId !== 0
                                    ? 'Update'
                                    : 'Save'
                            }
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}

export default AddMember;
