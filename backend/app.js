import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import router from './routes/router.js';
const app = express();
app.use(helmet());
app.use(express.json());
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: { error: "Too many requests, please try again later." }
});
app.use(limiter);
app.use('/api', router);
export default app;
//# sourceMappingURL=app.js.map