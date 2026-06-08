import { rateLimit } from 'express-rate-limit';



export const  loginLimiter = rateLimit({
    windowMs: 5 * 60 * 1000,
    limit: 8,
    standardHeaders: true,
    legacyHeaders: false,
    ipv6Subnet: 56,
});

