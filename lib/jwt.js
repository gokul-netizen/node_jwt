import jwt from 'jsonwebtoken';
import handleErrors from './errorClass.js';



export  function GenerateToken(id , email ){
    try {

        const userPayload = {
            id : id,
            email : email
        }

        
        const secretKey = process.env.JWT_SECRET;
      
        const options = {
            expiresIn : '7d'
        }
        const token =  jwt.sign(userPayload , secretKey , options);

        return token;

    } catch (error) {
        console.error(error.message);
    }
}


export  function verifyToken(token){
    try {
        if(!token){
            throw new handleErrors("Token haven't passed. Please pass it");
        }

        
        const secretKey = process.env.JWT_SECRET;

        const decoded =  jwt.verify(token,secretKey);

        return decoded;

    } catch (error) {
          console.error(error.message);
    }
}