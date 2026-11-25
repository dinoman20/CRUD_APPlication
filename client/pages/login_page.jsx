import { useState, useEffect } from 'react';
import '/src/assets/App.css'
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router';

function account_call() {
    navigate("/Account")
}

function Login(){
    const [logged_in, setStatus] = useState(false);
    const [actype, setAccount] = useState('');
    let navigate = useNavigate();

    useEffect(() => {
        if(logged_in){
            navigate("/inventory")
        }
    }, [logged_in]);

    return(
        <>
            <form class = "login-page">
                
                <fieldset>
                <h1> Login </h1>
                    <div class = "form-allign">
                        <label for="name">Username: </label>
                        <input type="name" name="Username" id="user"  />
                    </div>
                    <div class="form-allign">
                        <label for="password">Password: </label>
                        <input type="password" id="pass" name="password"   />
                    </div>
                    <div class="button-allign">
                        <input className="styled" type="button" value="Login" onClick={() => setStatus(!logged_in)}/>
                        <input className="styled" type="button" value="Create Account " />

                        <select
                            value={actype}
                            onChange={e => setAccount(e.target.value)}
                            >
                            <option value="User">User</option>
                            <option value="Industry">Industry</option>
                        </select>
  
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


*/