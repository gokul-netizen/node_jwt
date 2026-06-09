import express from 'express';
import { handleLogin, handleSignup } from '../controllers/auth.js';
import { loginLimiter } from '../lib/loginRatelimit.js';
import { userMiddleware } from '../middleware/user.js';
import { userProfile } from '../controllers/user.js';
import passport from '../lib/passPort.js';


const authRoute = express.Router();


authRoute.post('/signup',  handleSignup);
authRoute.post('/signin', loginLimiter, handleLogin);
authRoute.get('/user', userMiddleware , userProfile);


export default authRoute;
