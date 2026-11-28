import 'dotenv/config';
import jwt from 'jsonwebtoken';
import cookieparser from 'cookie-parser';
import express from "express";
import pool from "./db.config.js";
const app = express();

const port = process.env.PORT ;
app.use(express.json());
app.use(cookieparser());
const authen = (req,res,next) => {
    
}

const Input_User = async(req,res) => {

    console.log('Received POST Data:', req.body);
    let First_Name = req.body.formData.Fname;
    let Last_Name = req.body.formData.Lname;
    let Username = req.body.formData.Username;
    let pass = req.body.formData.password;

    const values = [First_Name, Last_Name, Username, pass];
    const text = `INSERT INTO users (First_Name, Last_Name, Username, password) VALUES ($1, $2,$3, crypt($4, gen_salt('bf') ));`;

    try{
        //const result = await pool.query('SELECT * FROM USERS');
        //console.log(result.rows[0]);
        const result = await pool.query(text, values);
        console.log(result);
        
        //result = await pool.query(`{}`);
        return res.status(200).json({message: 'Data received successfully'});
    }
    catch(err){
        console.log(err);
        return res.status(404).json({message: 'Data Not received'});
    }
}
const Validate_user = async(req,res) =>{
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
                sameSite: 'None', secure: true,
                maxAge: 24 * 60 * 60 * 1000
            });

            return res.status(200).json({
                payload,
                token});
        }
        else{
            return res.status(406).json({
                message: 'Invalid credentials'
            });
        }
    }
    catch(err){
        console.log(err);
        return res.status(404).json({message: err});        
    }
}
const Get_inventory = async(req,res) =>{
    try{
        const result = await pool.query('select * from records');
        console.log(result);
        return res.status(200).json(result);     
    }
    catch(err){
        return res.status(404).json({message: err});        
    }    
}
const Get_inventory_U = async(req,res) => {
    let userID = req.params.id;
    try{
        const result = await pool.query(`SELECT (item,description,quanity) from records where userid = ${userID};`);
        
        return res.status(200).json(result);     
    }
    catch(err){
        return res.status(404).json({message: err});        
    }    
}
app.post('/api/auth/register',Input_User);

app.post('/api/auth/login',Validate_user);

app.get('/api/records',Get_inventory);

app.get('/api/records/:id',Get_inventory_U);

//app.POST()
//app.PUT()
//app.PATCH
//app.DELETE
app.listen(port, () => {
    //files();
    console.log(`Server listening on the port  ${port}`);
})

/*
INSERT INTO public.USERS(First_Name,Last_Name,Username,pass)
VALUES ('Dom','Kick','DonK','pass')

 https://medium.com/@nishith.explorer/postgresql-pgcrypto-secure-data-without-leaving-sql-22eac1ae1251
UPDATE users 
SET pass_hash = crypt('MyPassword123', gen_salt('bf', 12));


--Example – Verify login
 
INSERT INTO users (First_Name, Last_Name, Username, password) VALUES ('Test', 'testing','Username',crypt('password', gen_salt('bf') ))
SELECT (pass_hash = crypt('enteredPass', pass_hash)) AS is_valid
FROM users WHERE username = 'alice';
*/