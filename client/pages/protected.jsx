import { Navigate, Outlet, useParams } from "react-router";
import { useState, useEffect} from "react";
import axios from "axios"

const PrivateRoutes = () => {
    
    const [verify,setVerify] = useState(false);
    const [loading,setLoading] = useState(true);
    const { id } = useParams();
    const userID = id;

    useEffect(() => {
        let mount = true;
        const token = localStorage.getItem('token');


        if (!token || !userID) {
            setVerify(false);
            setLoading(false);
            return;
        }
        const verifyaccess = async() => {
            try{
                const resposne = await axios({
                    method: "get",
                    url: `/api/validate/${userID}`,
                    headers: {
                        Authorization: `Bearer ${token}`
                    },
                    withCredentials: true,
                });
                if(mount){
                    setVerify(resposne.status === 200);
                }
            }
            catch(err){
                if(err.response?.status === 401){
                    try{
                        const refreshres = await axios({
                            method: "post",
                            url: `/api/auth/refresh`,
                            withCredentials: true
                        });  
                        const newToken = refreshres.data.token;
                        if(newToken){
                            localStorage.setItem('token',newToken);
                            const resposne = await axios({
                                method: "get",
                                url: `/api/validate/${userID}`,
                                headers: {
                                    Authorization: `Bearer ${newToken}`,
                                    
                                },
                                withCredentials: true,
                            });
                            if(mount){
                                setVerify(resposne.status === 200);
                            } 
                            return;                     
                        }  
                    }
                    catch(reErr){
                        console.error(reErr);
                    }
                }
                else{
                    console.log(err);
                }
            if(mount){
                setVerify(false);
            }
            }
            finally{
                if(mount){
                    setLoading(false);
                }
            }
        }
        verifyaccess();
        
    }, [userID]);

    if (loading) {
        return <div>Loading...</div>;
    }
    return(
        verify ? <Outlet /> : <Navigate to="/" replace />
    )

    
}
export default PrivateRoutes;
