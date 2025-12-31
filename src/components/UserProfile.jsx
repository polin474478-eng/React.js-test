import React, { useState } from "react";
function UserProfile(){
    const [username, setUsername] = useState('Userl');
    const [age, setAge] = useState(25);
    return(
        <div>
            <h1>User: {username}</h1>
            <p>Age: {age}</p>
            <button onClick={()=>setAge(age+1)}>Increase Age</button>
        </div>
    );
}
export default UserProfile;