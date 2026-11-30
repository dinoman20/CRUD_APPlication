import { useState } from 'react';
import axios from "axios"
import { useNavigate } from 'react-router';
import '/src/assets/page.css'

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
        const error_text = document.getElementById("er_text")   
        try{
            const response = await 
                axios({
                    method: "post",
                    url: "/api/auth/register",
                    headers: {
                        "Content-Type" : "application/json",
                    },
                    withCredentials: true,
                    data: {
                        formData
                    }
                
                })
            if(response.status === 200){
                setFormData({
                    Fname: '',
                    Lname: '',
                    Username:'',
                    password: ''            
                });
                localStorage.setItem('token',response.data.token);
                localStorage.setItem('user',JSON.stringify(response.data.payload.userID));
                navigate(`/Inventory/Access/${response.data.payload.userID}`)
            }
        }
        catch(error){
            if(error.response.status === 409){
                error_text.hidden = false;
            }
            else{
                console.error(error);
            }
        }
    
        

    };

    return(
        <>
            <input className="styled" type="button" value="<-" onClick={()=>navigate("/")}/>
            <form class = "login-page" onSubmit={handlesubmit}>
                
                <fieldset>
                    <h1> Create Account </h1>
                    <div class = "form-allign">
                        <label for="Fname">First Name: </label>
                        <input type="text" name="Fname" id="Fname" required value={formData.Fname} onChange={handleChange}/>
                    </div>
                    <div class = "form-allign">
                        <label for="Lname">Last Name: </label>
                        <input type="text" name="Lname" id="Lname" required value={formData.Lname} onChange={handleChange}/>
                    </div>
                    <div class = "form-allign">
                        <label for="user">Username: </label>
                        <input type="text" name="Username" id="user" required value={formData.Username} onChange={handleChange}/>
                        <p id="er_text" hidden >Username already in use</p>
                    </div>
                    <div class="form-allign">
                        <label for="password">Password: </label>
                        <input type="password" name="password" id="pass" required value={formData.password} onChange={handleChange}/>
                    </div>
                    <div class="button-allign">
                        <input className="styled" type="Submit" value="Create Account " />
  
                    </div>  
                            
                </fieldset>              
            </form>
        </>
   );


}

