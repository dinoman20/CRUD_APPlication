import 'dotenv/config';
import jwt from 'jsonwebtoken';
import cookieparser from 'cookie-parser';
import express from "express";
import pool from "./db.config.js";
import {authen , authori} from "./authen.js"
const app = express();

const port = process.env.PORT ;
app.use(express.json());
app.use(cookieparser());

const Input_User = async(req,res) => {

    //console.log('Received POST Data:', req.body);
    const First_Name = req.body.formData.Fname;
    const Last_Name = req.body.formData.Lname;
    const Username = req.body.formData.Username;
    const pass = req.body.formData.password;
    
    const values = [First_Name, Last_Name, Username, pass];
    const text = `INSERT INTO users (First_Name, Last_Name, Username, password) VALUES ($1, $2, $3, crypt($4, gen_salt('bf'))) RETURNING id;`;

    try{
        //const result = await pool.query('SELECT * FROM USERS');
        //console.log(result.rows[0]);
        const result = await pool.query(text, values);
        const payload = {
            userID: result.rows[0].id,
            username: Username
        }
        const token = jwt.sign(payload, process.env.JWT_SECRET_KEY, { expiresIn: '15m' });
        const refreshtoken = jwt.sign(payload, process.env.JWT_SECRET_KEY_REFRESH, { expiresIn: '1d' });

        res.cookie('jwt', refreshtoken, {
            httpOnly: true,
            sameSite: 'Lax', secure: true,// change to true for dev
            maxAge: 24 * 60 * 60 * 1000
        });

        return res.status(200).json({payload,token});        

    }
    catch(err){
        if(err.code === '23505'){
            return res.status(409).json({
                error: 'Same Username'
            })        
        }
        return res.status(500).json({message: "Register error"});
    }
}
const Login_user = async(req,res) =>{

    let User = req.body.formData.Username;
    let pass = req.body.formData.password;  

    const values = [pass,User];
    const text = ` SELECT id, crypt($1, password) AS valid FROM users WHERE username = $2;`;
    
    try{
        const result = await pool.query(text,values);
        if(result.rowCount == true){
            const payload = {
                userID: result.rows[0].id,
                username: User
            }
            const token = jwt.sign(payload, process.env.JWT_SECRET_KEY, { expiresIn: '15m' });
            const refreshtoken = jwt.sign(payload, process.env.JWT_SECRET_KEY_REFRESH, { expiresIn: '1d' });

            res.cookie('jwt', refreshtoken, {
                httpOnly: true,
                sameSite: 'Lax', secure: true,// change to true for dev
                maxAge: 24 * 60 * 60 * 1000
            });

            return res.status(200).json({
                payload,
                token});
        }
        else{
            return res.status(401).json({
                message: 'Invalid credentials'
            });
        }
    }
    catch(err){
        console.log(err);
        return res.status(404).json({message: err});        
    }
}
const Validate_user = async(req,res) => {
    return res.status(200).json({message: "test"});
}
const refreshTok = async (req,res) => {
    const refreshToken = req.cookies?.jwt;
    if (!refreshToken){
        return res.status(401).json({message: 'No Token'});
    }
    jwt.verify(refreshToken,process.env.JWT_SECRET_KEY_REFRESH,(err,decoded) => {
        if(err){    
            return res.status(401).json({ message: 'Invalid token or Expired' }); 
        }
        const payload = {
            userID: decoded.userID,
            username: decoded.username
        }
        const token = jwt.sign(payload, process.env.JWT_SECRET_KEY, { expiresIn: '15m' });

        return res.status(200).json({
            payload,
            token});
    });

}
const Get_inventory = async(req,res) =>{
    try{
        const result = await pool.query('select * from records');
        return res.status(200).json(result);     
    }
    catch(err){
        return res.status(500).json({message: err});        
    }    
}
const Get_inventory_D = async(req,res) =>{
    let userID = req.params.id;
    let item = req.params.item;
    const values = [item,userID];
    const text = `select * from records where item = $1 and userid = $2;`;

    try{
        const result = await pool.query(text,values);

        return res.status(200).json(result);     
        
    }
    catch(err){
        return res.status(500).json({message: err});        
    }       

}
const Get_inventory_U = async(req,res) => {
    let userID = req.params.id;
    try{
        const result = await pool.query('SELECT * from records where userid = $1', [userID]);
        
        return res.status(200).json(result);     
    }
    catch(err){
        return res.status(500).json({message: err});        
    }    
}
const add_inventory = async(req,res) => {
    let userID = req.params.id;
    let Item = req.body.formData.Item;
    let description = req.body.formData.description;  
    let quanity = req.body.formData.quanity;  
    const values = [userID, Item, description, quanity];
    const text = `INSERT INTO records (userid ,item, description,quanity) VALUES ($1,$2,$3,$4);`;

    try{
        const result = await pool.query(text, values);
        
        return res.status(200).json(result);     
    }
    catch(err){
        return res.status(500).json({message: err});        
    }        
}
const delete_record = async(req,res) => {
    let userID = req.body.user;
    let Item = req.body.item;

    const values = [userID, Item];
    const text = `DELETE FROM records where userid = $1 AND item = $2`;
    
    try{
        const result = await pool.query(text, values);
        return res.status(200).json(result);     
    }
    catch(err){
        return res.status(500).json({message: err});        
    }        
}
const update_inventory = async(req,res) => {
    let field = req.body.field;
    let value = req.body.value;
    let user = req.body.user;  
    let item = req.body.item;     

    const values = [value, user, item];
    const text = `UPDATE records set ${field} = $1 where userid = $2 AND item = $3;`;

    try{
        const result = await pool.query(text, values);

        return res.status(200).json(result);     
    }
    catch(err){
        return res.status(500).json({message: err});        
    }        
}
const Get_users = async(req,res) => {
    try{
        const result = await pool.query('select id,first_name,last_name,username from users;');
        
        return res.status(200).json(result);     
    }
    catch(err){
        return res.status(500).json({message: err});        
    }    
}

app.post('/api/auth/register',Input_User);

app.post('/api/auth/login',Login_user);

app.get('/api/users',Get_users);

app.get('/api/records',Get_inventory);

app.get('/api/records/:id',Get_inventory_U);

app.get('/api/detail/:id/:item',Get_inventory_D);

app.get('/api/validate/:id',authen,authori,Validate_user);

app.post('/api/auth/refresh',refreshTok);

app.post('/api/records/:id',authen,authori,add_inventory);

app.patch('/api/records/:id',authen,authori,update_inventory);
//app.PUT()

app.delete('/api/records/:id',authen,authori,delete_record);

app.listen(port, () => {
    //files();
    console.log(`Server listening on the port  ${port}`);
})

