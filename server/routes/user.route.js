import express from 'express';
// import { registerUser, loginUser } from '../controllers/auth.controller.js';
import { getCurrentUser } from '../controllers/user.controller.js';
import isAuth from '../middleware/isAuth.js';

const userRouter = express.Router();

userRouter.get('/currentuser', isAuth, getCurrentUser);

export default userRouter;