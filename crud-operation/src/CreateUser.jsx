import { useState } from "react";

async function CreateUser({ onCancel, customerToEdit }) {

    const [customer, setCustomer] = useState(
        customerToEdit || {
            username: '',
            password: '',
            rePassword: ''

        })
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setCustomer({
            ...customer,
            [e.target.name]: e.target.value
        })
    }
    const handleSubmit = async (e) => {
        e.preventDefault()
        if (customer.password !== customer.rePassword) {
            setError('Password and Retype Password do not match!');
            return;
        }

        setError('');
        alert('Passwords matched successfully!');
    };

    try {

            const accessToken = localStorage.getItem('accessToken');

        const response = await fetch('http://localhost:8081/createLogin',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${accessToken}`
                },
                body: JSON.stringify(customer)
            }
        )
        if (!response.ok) {
            throw new Error('Failed to update customer');
        }
        const data = await response.json()
        console.log('Login added:', data)
        alert('Login Added successfully!')


    } catch (error) {

    }
    return (

        <><h3>Create New User</h3>
            <form onSubmit={handleSubmit}>
                <div className="username">
                    <label>Enter Username</label>
                    <input type="text" name="username" value={customer.username} onChange={handleChange} />
                </div>
                <div className="pw">
                    <label>Enter Password</label>

                    <input type="text" name="password" value={customer.password} onChange={handleChange} />
                </div>
                <div className="rePw">
                    <label>Re-type Password</label>
                    <input type="text" name="rePassword" value={customer.rePassword} onChange={handleChange} />
                </div>
                <div className="submitBtn">
                    <button className="saveBtn" type="submit"> {customerToEdit ? 'Update' : 'Submit'} </button>
                    <button className='cancelBtn' type="button" onClick={onCancel}>Cancel</button>
                </div>
                {error && (
                    <p style={{ color: 'red' }}>
                        {error}
                    </p>
                )}
            </form>
        </>
    )

}

export default CreateUser;