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

                const result = await client.query("SELECT * FROM users WHERE email = $1",[profile.emails[0].value]);

                let user = result.rows[0];
      
                if(!user){
                    user = await client.query("INSERT INTO users (username, email) VALUES ($1, $2) RETURNING *",[profile.displayName, profile.emails[0].value]);
                }

                
                return done(null, user); 
                
            } catch (error) {
                console.log("Google authentication error:", error);
                return done(error, null); 
            }
        }
    )
);


passport.serializeUser((user, done) => {
    const userId = user.id;
    done(null, userId);
});


passport.deserializeUser(async (id, done) => {
    try {
       
        done(null, id);
    } catch (error) {
        done(error);
    }
});

export default passport;