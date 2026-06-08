import bcrypt from "bcryptjs";
import handleErrors from "../lib/errorClass.js";
import { client } from "../lib/database.js";
import { GenerateToken } from "../lib/jwt.js";

export async function handleSignup(req, res) {
  try {

    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      throw new handleErrors("username , email and password are required", 400);
    }

    const exist = await client.query(`SELECT id FROM users WHERE email= $1`, [
      email,
    ]);

    if (exist.rows.length > 0) {
      throw new handleErrors(`${username} this user already exists`, 400);
    }

    const password_hash  = await bcrypt.hash(password , 10);

    const user = await client.query(
      `INSERT INTO users (username , email , password_hash) VALUES ($1 , $2 , $3)  RETURNING id, username, email `,
      [username, email, password_hash],
    );

    const token = await GenerateToken(user.rows[0].id , user.rows[0].email);

    res.cookie('Token', token , {
     httpOnly: process.env.Environment === "production",
     secure: false ,
     sameSite: 'strict',
     maxAge: 7 * 24 * 60 * 60 * 1000
    });
      

    return res.status(200).json({ message: "User created" });

  } catch (error) {

    return res.status(error.statusCode || 500).json({
      message: error.message || "Internal Server Error",
    });
    
  }
}


export async function handleLogin(req , res){
  try {
    
    const {email , password} = req.body;

    if (!email || !password) {
      throw new handleErrors("email and password are required", 400);
    }

    const result = await client.query(`SELECT id , email , password_hash FROM users WHERE email= $1`, [
      email, 
    ]);

    if (result.rows.length ===  0) {
      throw new handleErrors(`Invalid Credentials`, 400);
    }

    const user = result.rows[0];

    const matchPassword = await bcrypt.compare(password , user.password_hash);

    if(!matchPassword){
      throw new handleErrors("Invalid Credentials" , 400);
    }

    const token = await GenerateToken(user.id , user.email);

    res.cookie('Token', token, {

     httpOnly: process.env.Environment === "production",
     secure: false,
     sameSite: 'strict',
     maxAge: 7 * 24 * 60 * 60 * 1000

    });

    return res.status(200).json({message : "Loggin Success"});

  } catch (error) {
    
    return res.status(error.statusCode || 500).json({
      message: error.message || "Internal Server Error",
    });
    
  }
}
