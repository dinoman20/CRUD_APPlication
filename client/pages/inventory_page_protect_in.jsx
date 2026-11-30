
import axios from 'axios';
import { useParams ,useNavigate} from "react-router";
import { useState, useEffect } from 'react';

export default function Inventory_Access_in(){
    const { id } = useParams();
    const [formData,SetForm] = useState({
        Item: "",
        description: "",
        quanity: 0
    });
    
    let navigate = useNavigate()
    const handleChange = (e) => {
        const { name, value} = e.target;
        SetForm({
            ...formData,
            [name]: value
        });
    };   

    const handlesubmit = async(e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        try{
            await axios({
                method: "post",
                url: `/api/records/${id}`,
                headers: {
                    "Content-Type" : "application/json",
                    Authorization: `Bearer ${token}`
                },
                withCredentials: true,
                data: {
                    formData
                }
            })
            navigate(`/Inventory/Access/${id}`)
        }
        catch(err){
            console.error("Update failed:", err);
        }
    };   

    
    return(
        <>
            <div className = "top-bar">
                <button className="button-fix" type="button" onClick={() => navigate("/")}>Home</button>

                <button className="button-fix" type="button" onClick={() => navigate(`/Inventory/Access/${id}`)}>User page</button>
                
            </div>
            <h1> WIIMart Inventory Input</h1>
            <form method="post" className="forms_style" onSubmit={handlesubmit}>
                <div className="input-form">
                    <label htmlFor="Item">
                        
                        Item </label>
                    <input type="text" name="Item" id="Item" required value={formData.Item} onChange={handleChange}/>
                </div>

                <div className="input-form">
                    <label htmlFor="description">Description: </label>
                    <textarea id="description" rows="5" cols="30" name="description" required value={formData.description} onChange={handleChange}></textarea>
                </div>

                <div className="input-form">
                    <label htmlFor="quanity">Quantity: </label>
                    <input type="number" name="quanity" min="1" id="quanity" required value={formData.quanity} onChange={handleChange}/>
                </div>
                <div className="input-form">
                    <input type="submit" value="Enter" />
                </div>

            </form>        

        </>
    );  

}
