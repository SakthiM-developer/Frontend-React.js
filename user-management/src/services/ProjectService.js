const API_URL = 'http://localhost:8080/addProject';
const API_LIST = 'http://localhost:8080/getProjectList';

export const getProjectList = async () => {
    const token = sessionStorage.getItem('token');

    const response = await fetch(`${API_LIST}`,
        {
            method:'GET',
            headers:{
                
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        }
    )
    if (!response.ok) {
        throw new Error('Invalid username or password');
    }

    return await response.json();
}
export const addProject = async(project) => {

    
    const token = sessionStorage.getItem('token');
    const response = await fetch(`${API_URL}`,{
        method:'POST',
        headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
        body: JSON.stringify({
            projectName : project.projectName,
            projectDescription : project.projectDescription,
            priority:project.priority,
            projectStatus:project.projectStatus,
            manager:project.manager,
            userIds:project.userIds,
            startDate:project.startDate,
            endDate:project.endDate
        })
    }
    )
    console.log('response ',response);
    if (!response.ok) {
        throw new Error('Error on response');
    }


    return await response.json();
}
