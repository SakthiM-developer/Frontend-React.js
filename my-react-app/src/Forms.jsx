import { useState } from "react";

function Myform(){

    const [name, setName] = useState("");
    function handleChange(e){
        setName(e.target.value);
    }
    function handleSubmit(e){
        e.preventDefault();
        alert(name);
    }
    return(
        <><h1>User Info</h1><form onSubmit={handleSubmit}>
            <label> Enter Your Name</label>
            <input type="text" 
            value={name}
            onChange={handleChange}/>
            <input type="submit"/>
        </form></>
    )
}

function UserText(){
    const [textContent, setTextContent] = useState("");
function submitAction(a){
a.preventDefault();
alert(textContent);
}
function changeAction(a){

    setTextContent(a.target.value);

}
    return(
        <form onSubmit={submitAction}>
            <h1>Text Area</h1>
            <label>About User</label>
            <textarea name="user" id="userTxt" value={textContent} onChange={changeAction}></textarea>
            <input type="submit"/>
        </form>
    )
}




export default UserText;