import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router';

//const actype = "User"
export default function Account() {
    let navigate = useNavigate()
    const [formData, setFormData] = useState({
        Fname: '',
        Lname: '',
        Username:'',
        password: '',
    });
    const handleChange = (e) => {
        const { name, value} = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };
    const handlesubmit = async(e) =>{

        e.preventDefault();

        console.log(formData);
        //
        fetch('/api/auth/login', {
            method: "POST",
            headers: {
                "Content-Type" : "application/json",
            },
            body: JSON.stringify({
                formData
            }),
    
        })
        // Converting to JSON
        .then(response => response.json())
        // Displaying results to console
        .then(json => console.log(json));

        //
        setFormData({
            Fname: '',
            Lname: '',
            Username:'',
            password: ''            
        })
        navigate("/")
    };

    return(
        <>
            <form class = "login-page" onSubmit={handlesubmit}>
                <fieldset>

                    <h1> Create Account </h1>
                    
                    <div class = "form-allign">
                        <label for="Fname">First Name: </label>
                        <input type="text" name="Fname" id="Fname" value={formData.Fname} onChange={handleChange}/>
                    </div>
                    <div class = "form-allign">
                        <label for="Lname">Last Name: </label>
                        <input type="text" name="Lname" id="Lname" value={formData.Lname} onChange={handleChange}/>
                    </div>
                    <div class = "form-allign">
                        <label for="user">Username: </label>
                        <input type="text" name="Username" id="user" value={formData.Username} onChange={handleChange}/>
                    </div>
                    <div class="form-allign">
                        <label for="password">Password: </label>
                        <input type="password" name="password" id="pass" value={formData.password} onChange={handleChange}/>
                    </div>
                    <div class="button-allign">
                        <input className="styled" type="Submit" value="Create Account " />
  
                    </div>  
                            
                </fieldset>              
            </form>
        </>
   );


}

