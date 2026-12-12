
// const dashboardData = {
//     stats: {
//         totalUsers: 2420,
//         activeUsers: 1210,
//         inactiveUsers: 316
//     },

//     recentUsers: [
//         {
//             id: 1,
//             name: 'Arun Kumar',
//             email: 'arun@gmail.com',
//             role: 'Admin',
//             status: 'Active',
//             createdDate: '2026-11-01'
//         },
//         {
//             id: 2,
//             name: 'Priya Sharma',
//             email: 'priya@gmail.com',
//             role: 'Manager',
//             status: 'Active',
//             createdDate: '2026-11-02'
//         },
//         {
//             id: 3,
//             name: 'Karthik Raj',
//             email: 'karthik@gmail.com',
//             role: 'User',
//             status: 'Inactive',
//             createdDate: '2026-11-03'
//         },
//         {
//             id: 4,
//             name: 'Divya S',
//             email: 'divya@gmail.com',
//             role: 'User',
//             status: 'Active',
//             createdDate: '2026-11-04'
//         },
//         {
//             id: 5,
//             name: 'Vijay Kumar',
//             email: 'vijay@gmail.com',
//             role: 'Manager',
//             status: 'Active',
//             createdDate: '2026-11-05'
//         },
//         {
//             id: 6,
//             name: 'Sneha M',
//             email: 'sneha@gmail.com',
//             role: 'User',
//             status: 'Inactive',
//             createdDate: '2026-11-06'
//         }
//     ]
// };
const API_URL = 'http://localhost:8080/users';

export const getDashboardData = async () => {

    
    const token = sessionStorage.getItem('token');

    const response = await fetch(API_URL,
        {
            method:'GET',
            headers :{
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        }
    )
    if (!response.ok) {
        throw new Error('Invalid username or password');
    }

    return await response.json();
};