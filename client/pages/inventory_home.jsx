import axios from 'axios';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import '/src/assets/page.css'

export default function Home(){
    const [data, setdata] = useState([]);
    const [udata, setudata] = useState([]);
    const [LoggedIn, setLoggedIn] = useState(() => Boolean(localStorage.getItem('token')));
    const [user] = useState(() => localStorage.getItem('user'));
    const [selectdid,setid] = useState("");
    const navigate = useNavigate()
    const formatdesc = (text) => {
        return text.slice(0, 100) + "...";
    };
    useEffect(() => {
        axios
        .get('/api/records/')
        .then(res => res.data.rows)
        .then(data => setdata(data))
        .catch(err => console.error("error", err));
    }, []);

    const Loggedout = () =>{
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setLoggedIn(false);
    }
    useEffect(() => {
        axios
        .get('/api/users/')
        .then(res => res.data.rows)
        .then(data => setudata(data))
        .catch(err => console.error("error", err));
    }, []);

    const detail_page = (data) =>{

        navigate(`/detail/${data.userid}/${data.item}`);
    }
    const detail_page_u = (data) =>{

        if(data.target.value !== ""){
            const id = data.target.value.match(/\d+/);
            navigate(`/Inventory/${id}`);
        }
        
    }
    return(
        <>
        <div className="top-bar">
                {!LoggedIn ? (
                <button className="button-fix" type="button"onClick={() => navigate('/Login')}>
                    Login
                </button>
                ) : (
                LoggedIn && (
                    <button className="button-fix" type="button" onClick={Loggedout}>
                    Logout
                    </button>
                )
                )}
                <button className="button-fix" hidden={!LoggedIn} type="button" onClick={() => navigate(`/Inventory/Access/${user}`)}>User Page</button>
                <label htmlFor="user-select">Users Inventory: </label>
                <select id="user-select" name="users"  onChange={(e) => detail_page_u(e)}>
                    <option value="">--Please choose an option--</option>
                    {udata.map((u) => (
                        <option key={u.userid} value={u.userid}>
                            {[u.username,"+", u.id]}
                        </option>
                        
                    ))}
                </select>

            </div>
            <h1> WIIMart Inventory </h1>
            <table className='table table-striped table-hover'>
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
                                {row.item}
                            </td>
                            <td className = 'descr_table'>{formatdesc(row.description)}</td>
                            <td>{row.quanity}</td>
                        </tr>
                    ))}

                </tbody>
            </table>

        </>

    );
}
