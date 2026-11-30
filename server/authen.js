import jwt from 'jsonwebtoken';
import 'dotenv/config';

const authen = (req,res,next) => {

    const tokenwith = req.headers.authorization;

    if (!tokenwith || !tokenwith.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'No token provided' });
    }
    const token = req.headers.authorization.split(' ')[1];
    if(!token){
        return res.status(401).json({ message: 'No token' });
    }
    
    jwt.verify(token,process.env.JWT_SECRET_KEY,(err,decoded) => {
        if(err){
            if(err.name === 'TokenExpiredError'){
                return res.status(401).json({ message: 'Expired token' }); 
            }
            console.log(err);
            return res.status(401).json({ message: 'Invalid token' }); 
        }
        req.user=decoded;
        next();
    });
    
    //return res.status(403).json({ message: 'No token provided' });
};
const authori =  (req,res,next) =>{
    const userid =  req.params.id;

    if (req.user.userID != userid) {
        return res.status(403).json({ message: "Access denied" });
    }
    next(); 
 
}

export {authen , authori};