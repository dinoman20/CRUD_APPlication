import { useState, useEffect } from 'react';
import axios from "axios"
import '/src/assets/App.css'
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router';



function Login(){
    const navigate = useNavigate();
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
    const account_call = () =>{
        navigate("/Create-Account");   
    }
    const handlesubmit = async(e) => {
        e.preventDefault();
        const error_text = document.getElementById("er_text");   
        try{
            const response = await 
                axios({
                    method: "post",
                    url: "/api/auth/login",
                    headers: {
                        "Content-Type" : "application/json",
                    },
                    data: {
                        formData
                    }
                })
                
            localStorage.setItem('token',response.data.token);
            localStorage.setItem('user',JSON.stringify(response.data.payload.userID));
            navigate(`/Inventory/Access/${response.data.payload.userID}`)
            
        }
        catch(err){
            error_text.hidden = false;
            console.log(err);
        }

    };



    return(
        <>
            <div className = "box">
                <button className="button-fix" type="button" onClick={() => navigate("/")}>Home</button>
            </div>
            <form className = "login-page" onSubmit={handlesubmit}>
                <fieldset>
                <h1> Login </h1>
                    <p id="er_text" hidden >Username or Password wrong</p>
                    <div className = "form-allign">
                        <label htmlFor="user">Username: </label>
                        <input type="text" name="Username" id="user" required value={formData.Username} onChange={handleChange}/>
                    </div>
                    <div className="form-allign">
                        <label htmlFor="password">Password: </label>
                        <input type="password" name="password" id="pass" required value={formData.password} onChange={handleChange}/>
                    </div>
                    <div className="button-allign">
                        <button className="styled" type="submit"> Login</button>
                        <button className="styled" type="button" onClick={account_call}> Create Account </button>
                    </div>        
                </fieldset>              
            </form>
        </>

    );
}



export default Login;
