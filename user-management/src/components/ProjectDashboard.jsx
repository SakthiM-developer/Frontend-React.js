import { useNavigate } from 'react-router-dom';
import { getProjectList } from '../services/ProjectService';
import { useState, useEffect } from 'react';
import './AddProject.css';

function ProjectList() {

    const [projects, setProjects] = useState([]);
    const navigate = useNavigate();

    const addProjectDetails = () => {
        navigate('/app/addProject');
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const result = await getProjectList();

            console.log('Project List:', result);

            setProjects(result);
        } catch (error) {
            console.error('Error fetching projects:', error);
        }
    };

    return (
        <div className="project-list-container">

            <div className="project-list-header">
                <h2>Project Management</h2>

                <button
                    type="button"
                    className="addProject-btn"
                    onClick={addProjectDetails}
                >
                    + Add Project
                </button>
            </div>

            <div className="project-card-grid">

                {projects.length > 0 ? (
                    projects.map((project) => (
                        <div className="project-card" key={project.projectId}>

                            <div className="project-card-header">
                                <h3>{project.projectName}</h3>

                                <span className={`project-status ${project.projectStatus?.toLowerCase()}`}>
                                    {project.projectStatus}
                                </span>
                            </div>

                            <p className="project-description">
                                {project.projectDescription}
                            </p>

                            <div className="project-card-details">

                                <div>
                                    <span className="detail-label">Manager</span>
                                    <span className="detail-value">{project.manager}</span>
                                </div>

                                <div>
                                    <span className="detail-label">Priority</span>
                                    <span className="detail-value">{project.priority}</span>
                                </div>

                            </div>

                            <div className="project-card-footer">
                                <span>
                                    Start: {project.startDate || 'Not assigned'}
                                </span>

                                <span>
                                    End: {project.endDate || 'Not assigned'}
                                </span>
                            </div>

                        </div>
                    ))
                ) : (
                    <div className="no-projects">
                        No projects found.
                    </div>
                )}

            </div>

        </div>
    );
}

export default ProjectList;