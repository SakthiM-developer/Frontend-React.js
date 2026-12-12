
import { useState } from "react";
import './AddProject.css';
import { getDashboardData } from "../services/DashboardService";
import { useEffect } from "react";
import { addProject } from "../services/ProjectService";
function AddProject() {

    const initialProject = {
        userId: 0,
        projectName: '',
        projectDescription: '',
        manager: '',
        priority: '',
        projectStatus: '',
        userIds: []
    };

    const handleTeamMemberChange = (userId) => {
        setProject(prev => {
            const isSelected = prev.userIds.includes(userId);

            return {
                ...prev,
                userIds: isSelected
                    ? prev.userIds.filter(id => id !== userId)
                    : [...prev.userIds, userId]
            };
        });
    };
    const [project, setProject] = useState(initialProject);
    const [users, setUsers] = useState({
        content: []
    });
    useEffect(() => { getUsers(); }, []);
    const getUsers = async () => {

        try {
            const result = await getDashboardData();

            setUsers(result);
        } catch (error) {

        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target;

        setProject(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("Project details:", project);
        try{

            const response = addProject(project);
            console.log('Add project Result:', response);
            alert('Project added successfully!');
            navigate('/app/project');
        }catch(error){
            
        }
    };

    return (
        <div className="add-project-container">
            <div className="project-form-card">

                <div className="project-form-header">
                    <h2>Create New Project</h2>
                    <p>Fill in the details below to create your project.</p>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="project-form-group">
                        <label>Project Name</label>
                        <input
                            type="text"
                            name="projectName"
                            value={project.projectName}
                            onChange={handleChange}
                            placeholder="Enter project name"
                            required
                        />
                    </div>

                    <div className="project-form-group">
                        <label>Project Description</label>
                        <textarea
                            name="projectDescription"
                            value={project.projectDescription}
                            onChange={handleChange}
                            placeholder="Describe your project"
                            rows="4"
                        />
                    </div>

                    <div className="project-form-group">
                        <label>Project Manager</label>
                        <input
                            type="text"
                            name="manager"
                            value={project.manager}
                            onChange={handleChange}
                            placeholder="Enter manager name"
                        />
                    </div>

                    <div className="project-form-group">
                        <label>Team Members</label>

                        <div className="team-members-container">
                            {users?.content?.map((user) => (
                                <label className="team-member-option" key={user.userId}>
                                    <input
                                        type="checkbox"
                                        checked={project.userIds.includes(user.userId)}
                                        onChange={() => handleTeamMemberChange(user.userId)}
                                    />

                                    <span>
                                        {user.firstName} {user.lastName}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="project-form-row">

                        <div className="project-form-group">
                            <label>Priority</label>
                            <select
                                name="priority"
                                value={project.priority}
                                onChange={handleChange}
                                required
                            >
                                <option value="">-- Set Priority --</option>
                                <option value="minor">Minor</option>
                                <option value="major">Major</option>
                                <option value="normal">Normal</option>
                            </select>
                        </div>

                        <div className="project-form-group">
                            <label>Status</label>
                            <select
                                name="projectStatus"
                                value={project.projectStatus}
                                onChange={handleChange}
                                required
                            >
                                <option value="">-- Set Status --</option>
                                <option value="pending">Pending</option>
                                <option value="progress">In Progress</option>
                                <option value="completed">Completed</option>
                            </select>
                        </div>

                    </div>

                    <button type="submit" className="project-submit-btn">
                        Create Project
                    </button>

                </form>
            </div>
        </div>
    );
}

export default AddProject;
