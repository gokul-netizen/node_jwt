import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";  
import {client} from "./database.js"
import dotenv from "dotenv";
dotenv.config();

passport.use(
    new GoogleStrategy(
        {
            clientID: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            callbackURL: "http://localhost:8000/auth/google/callback",
        },
        async (accessToken, refreshToken, profile, done) => {  
            try {

                const result = await client.query("SELECT id , username , email , google_id , verified FROM users WHERE email = $1",[profile.emails[0].value]);
      
                let user = result.rows[0];
      
                if(!user){

                    const newUser = await client.query("INSERT INTO users (username, email , google_id , verified ) VALUES ($1, $2 , $3 , $4) RETURNING id , username , email , verified",[profile.displayName, profile.emails[0].value , profile.id , profile.emails[0].verified]);
                    user = newUser.rows[0];

                }
                          
                return done(null, user); 
                
            } catch (error) {
                console.log("Google authentication error:", error);
                return done(error, null); 
            }
        }
    )
);

export default passport;