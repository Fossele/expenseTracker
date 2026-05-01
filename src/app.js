import express from 'express';
import xss from 'xss-clean';
import helmet from 'helmet';
import { protectedRoute } from './middleware/protectRoute.js';
import { isLoggedIn } from './middleware/isLoggin.js';



const app = express();
app.use(helmet());
app.use(protectedRoute());
app.use(isLoggedIn())
app.use(express.json());


import userRouter from './routes/user.route.js';
import expenseRouter from './routes/exp.route.js';

app.use('api/v1/users', userRouter);
app.use('api/vi/expenses', expenseRouter);

export default app;