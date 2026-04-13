import express from 'express';
import { googleAuthController,logout } from '../controllers/auth.controller.js';

const authrouter = express.Router();

authrouter.post('/google', googleAuthController);   
authrouter.post('/logout', logout);

export default authrouter;