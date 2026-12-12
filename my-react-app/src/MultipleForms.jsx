import { useState } from "react";

function MultipleInputs() {

    const [userInput, setUserInput] = useState({});
    const [submittedData, setSubmittedData] = useState(null);

    const handleChange = (e) => {

        const name = e.target.name;
        const value = e.target.value;
        setUserInput(values => ({ ...values, [name]: value }))    //This is called a computed property name.
    }

    const handleSubmit = (e) => {
        e.preventDefault(); // Prevent page refresh
        setSubmittedData(userInput);
    };


    return (
        <>
            <form onSubmit={handleSubmit}>
                <label>First Name : </label>
                <input type="text" name="firstName" value={userInput.firstName} onChange={handleChange} />
                <label>Last Name : </label>
                <input type="text" name="lastName" value={userInput.lastName} onChange={handleChange} />
                <input type="submit" />
            </form>
            {submittedData && (
                <div>
                    <h3>Submitted Values</h3>
                    <p>First Name: {submittedData.firstName}</p>
                    <p>Last Name: {submittedData.lastName}</p>
                </div>
            )}
        </>
    )
}

export default MultipleInputs;