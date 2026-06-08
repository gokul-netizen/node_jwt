import handleErrors from "../lib/errorClass.js";
import { verifyToken } from "../lib/jwt.js";
import { client } from "../lib/database.js";



export async function userMiddleware(req , res , next){
    try {

        const token = req.cookies.Token;


        if(!token){
            throw new handleErrors("No token exists");
        }

        const decoded = verifyToken(token);

        const userId = decoded.id;

        const user = await client.query(`SELECT id , email FROM users WHERE id= $1`, [ userId ]);

        if(!user){
            throw new handleErrors("Unathorized user", 404);
        }

        req.user = userId;

        next();
        
    } catch (error) {
        console.error(error.message);

    }
}