
const API_URL = 'http://localhost:8080/createUser';
const DEL_URL = 'http://localhost:8080/deleteUser';

const token = sessionStorage.getItem('token');
export const addMember = async (member) => {
    
    const response = await fetch(`${API_URL}?userId=${member.userId || 0}`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({

                firstName: member.firstName,
                lastName: member.lastName,
                email: member.email,
                phone: member.phone,
                gender: member.gender,
                role: member.role,
                active: member.active

            })
        }
    )
    console.log('response ',response);
    if (!response.ok) {
        throw new Error('Error on response');
    }

    return await response.json();
}

export const deleteMember = async(userId) => {
    const response = await fetch(`${DEL_URL}/${userId}`,
        {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
        }
    )
    console.log('response ',response);
    if (!response.ok) {
        throw new Error('Error on response');
    }

    return await response.json();
}