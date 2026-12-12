import { useState } from "react"

function AddUser({ onCancel, customerToEdit }) {

    const [customer, setCustomer] = useState(
        customerToEdit || {
            userId: '',
            customerName: '',
            age: '',
            orderId: '',
            location: ''

        })

    const handleChange = (e) => {
        setCustomer({
            ...customer,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {

            if (customerToEdit) {

                const response = await fetch('http://localhost:8080/updateCustomer',
                    {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(customer)
                    }
                )
                if (!response.ok) { throw new Error('Failed to update customer') }
                const data = await response.json()
                console.log('Customer updated:', data)
                alert('Customer updated successfully!')
                
            } else {

                const response = await fetch(
                    'http://localhost:8080/addCustomer',
                    {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(customer)
                    }
                )

                if (!response.ok) {
                    throw new Error('Failed to add customer')
                }

                const data = await response.json()

                console.log('Customer added:', data)

                alert('Customer added successfully!')
                setCustomer({
                    customerName: '',
                    age: '',
                    orderId: '',
                    location: ''
                })
            }





        } catch (error) {

 
            alert(error.message)
            alert('Something went wrong')


        }
    }

    return (
        <div className="form-container">

            <h3> {customerToEdit ? 'Update Customer Details' : 'Add User Details'} </h3>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Customer Name </label>
                    <input className="lbl-box" type="text" name="customerName" value={customer.customerName} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label>Age </label>
                    <input className="lbl-box" type="number" name="age" value={customer.age} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label>Purchasing Id </label>
                    <input className="lbl-box" type="number" name="orderId" value={customer.orderId} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label>Location </label>
                    <input className="lbl-box" type="text" name="location" value={customer.location} onChange={handleChange} />
                </div>

                <div className="submitBtn">
                    <button className="saveBtn" type="submit"> {customerToEdit ? 'Update' : 'Submit'} </button>
                    <button className='cancelBtn' type="button" onClick={onCancel}>Cancel</button>
                </div>
            </form>
        </div>
    )
}

export default AddUser;