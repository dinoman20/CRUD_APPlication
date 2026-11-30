import axios from 'axios';
import { useState, useEffect } from 'react';
import { useNavigate ,useParams } from 'react-router';
import '/src/assets/page.css'

export default function Detail(){
    const [data, setdata] = useState([]);
    const { id,item } = useParams();
    let navigate = useNavigate();
    useEffect(() => {
        axios
        .get(`/api/detail/${id}/${item}`)
        .then(res => res.data.rows)
        .then(data => setdata(data))
        .catch(err => console.error("error", err));
    }, [id, item]);

    return(
        <>
            <div className = "top-bar">
                <button className="button-fix" type="button" onClick={() => navigate("/")}>Home</button>
            </div>

            <fieldset className="form-stack">

                    <div className="form-field">
                        <h3>User </h3>
                        <div>{data[0]?.userid}</div>
                    </div>

                    <div className="form-field">
                        <h3>Item </h3>
                        <div>{data[0]?.item}</div>
                    </div>

                    <div className="form-field">
                        <h3>Description </h3>
                        <div>{data[0]?.description}</div>
                    </div>

                    <div className="form-field">
                        <h3>Quantity </h3>
                        <div>{data[0]?.quanity}</div>
                    </div>
                </fieldset>        
        </>
    )
}
