import { useState, useEffect } from 'react';
import '/src/assets/App.css'
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router';

function account_call() {
    let navigate = useNavigate();
    navigate("/Account")
}

function Login(){
    const [formData,SetForm] = useState({
        Username: "",
        password: ""
    });
    const handleChange = (e) => {
        const { name, value} = e.target;
        SetForm({
            ...formData,
            [name]: value
        });
    };
    const handlesubmit = async(e) => {
        
        await fetch('/api/auth/login', {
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
    };



    return(
        <>
            <form className = "login-page">
                <fieldset>
                <h1> Login </h1>
                    <div className = "form-allign">
                        <label htmlFor="user">Username: </label>
                        <input type="text" name="Username" id="user" value={formData.Username} onChange={handleChange}/>
                    </div>
                    <div className="form-allign">
                        <label htmlFor="password">Password: </label>
                        <input type="password" name="password" id="pass" value={formData.password} onChange={handleChange}/>
                    </div>
                    <div className="button-allign">
                        <input className="styled" type="button" value="Login" onClick={handlesubmit}/>
                        <input className="styled" type="button" value="Create Account " />


  
                    </div>        
                </fieldset>              
            </form>
        </>

    );
}



export default Login;

/*
                    <div class = "form-allign">
                        <label for="name">Email: </label>
                        <input type="email" name="email" id="email" required />
                    </div>
                    <div class="form-allign">
                        <label for="email">Password: </label>
                        <input type="password" id="pass" name="password"  required />
                    </div>
                    <div class="form-allign">
                        <input type="submit" value="Login" />
                    </div>  

                        <select
                            value={actype}
                            onChange={e => setAccount(e.target.value)}
                            >
                            <option value="User">User</option>
                            <option value="Industry">Industry</option>
                        </select>
*/