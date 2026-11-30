
import axios from 'axios';
import { useParams ,useNavigate} from "react-router";

import { useState, useEffect } from 'react';
export default function Inventory(){
    const [data, setData] = useState([]);
    const { id } = useParams();
    
    let navigate = useNavigate()
    
    useEffect(() => {
        axios
        .get(`/api/records/${id}`)
        .then(res => res.data.rows)
        .then(data => setData(data))
        .catch(err => console.error("error", err));
    }, [id]);
    const detail_page = (data) =>{

        navigate(`/detail/${data.userid}/${data.item}`);
    }
    return(
        <>
            <div className = "box">
                <button className="button-fix" type="button" onClick={() => navigate("/")}>Home</button>
            </div>
            <h1> WIIMart User Inventory </h1>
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
 
                            <td className = 'descr_table'>{row.description}</td>
                            <td>{row.quanity}</td>
                        </tr>
                    ))}
                </tbody>
            </table>


        </>
    );  

}