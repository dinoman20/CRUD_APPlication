
import axios from 'axios';
import { useParams ,useNavigate} from "react-router";
import { useState, useEffect } from 'react';

export default function Inventory(){
    const [data, setData] = useState([]);
    const [LoggedIn, setLoggedIn] = useState(() => Boolean(localStorage.getItem('token')));
    const [draft, setdraft] = useState({});
    const { id } = useParams();
    const [editing,setedit] = useState(false);
    const navigate = useNavigate()
    
    const formatdesc = (text) => {
        return text.slice(0, 100) + "...";
    };
    useEffect(() => {
        axios
        .get(`/api/records/${id}`)
        .then(res => res.data.rows)
        .then(data => setData(data))
        .catch(err => console.error("error", err));
    }, [id]);

    const Loggout = () =>{
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setLoggedIn(false);
        navigate('/');
    }
    const handleEnter = async(row, field) => {
        const token = localStorage.getItem('token');
        const rowkey = `${row.userid}-${row.item}-${field}`;

        const value = draft[rowkey];

        try{
            await axios({
                method: "patch",
                url: `/api/records/${id}`,
                headers: {
                    "Content-Type" : "application/json",
                    Authorization: `Bearer ${token}`
                },
                data: {
                    field: field,
                    value: value,
                    user: row.userid,
                    item: row.item
                }
            })
            navigate(`/Inventory/Access/${id}`);
        }
        catch(err){
            console.error("Update failed:", err);
        }
    }
    const handleChange = (row, field, value) =>{
        const rowkey = `${row.userid}-${row.item}-${field}`;
        setdraft({
            ...draft,
            [rowkey]: value
        });

    };
    const handleDelete = async(row) =>{
        const token = localStorage.getItem('token');
        try{
            await axios({
                method: "delete",
                url: `/api/records/${id}`,
                headers: {
                    "Content-Type" : "application/json",
                    Authorization: `Bearer ${token}`
                },
                withCredentials: true,
                data: {
                    user: row.userid,
                    item: row.item
                }
            })
            navigate(0);
        }
        catch(err){
            console.error("Delete failed:", err);
        }
    }
    
    const detail_page = (data) =>{

        navigate(`/detail/${data.userid}/${data.item}`);
    }
    return(
        <>
            <div className = "top-bar">
                <button className="button-fix" type="button" onClick={Loggout}>Logout</button>
                <button className="button-fix" type="button" onClick={() => navigate("/")}>Home</button>
                <button className="button-fix" type="button" onClick={() => setedit((edit) => !edit)}>{editing ? "Exit Mode" : "Edit Mode"}</button>
                <button className="button-fix" type="button" onClick={() => navigate(`/Inventory/Access/input/${id}`)}>Input</button>
                
            </div>
            <h1> WIIMart User Inventory </h1>
            <table id = 'unedittable' className='table table-striped table-hover' hidden ={editing}>
                <thead>
                    <tr>
                        <th>Item</th>
                        <th>Description</th>
                        <th>Quantity</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((row) => (
                        <tr key={`${row.userid}-${row.item}`}>
                            
                            <td className="item-cell">
                                <button className="inspect-btn" onClick={() => detail_page(row)}>Inspect</button>                                
                                {row.item}</td>
                            <td className = 'descr_table'>{formatdesc(row.description)}</td>
                            <td>{row.quanity}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <table className='table table-striped table-hover' hidden ={!editing}>
                <thead>
                    <tr>
                        <th>Item</th>
                        <th>Description</th>
                        <th>Quantity</th>
                    </tr>
                </thead>
                    <tbody>
                        {data.map((row) => (
                            <tr key={`${row.userid}-${row.item}`}>
                                <td>
                                    <button type="button" onClick={() => handleDelete(row)}> X</button>
                                    <input type="text" name="item" placeholder ={row.item} onChange={(e) => handleChange(row, "item", e.target.value)}/>
                                    <button type="button" onClick={() => handleEnter(row, "item")}> Enter</button>
                                </td>

                                <td >
                                    <textarea name="text" rows="3" cols="40" placeholder ={row.description} onChange={(e) => handleChange(row, "description", e.target.value)}  />
                                    <button type="button" onClick={() => handleEnter(row, "description")}> Enter</button>
                                </td>
                                
                                <td >
                                    <input type="number" name="quanity" placeholder ={row.quanity} onChange={(e) => handleChange(row, "quanity", e.target.value)}/>
                                    <button type="button" onClick={() => handleEnter(row, "quanity")}> Enter</button>
                                </td>

                            </tr>
                        ))}
                    </tbody>                    
            </table>            

        </>
    );  

}