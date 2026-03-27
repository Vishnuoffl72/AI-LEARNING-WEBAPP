import express from 'express';
import protect from '../middleware/auth.js';
import { uploadDocument } from '../controllers/documentController.js';
import upload from '../config/multer.js';

const routes = express.Router();

routes.use(protect);

routes.post('/upload',upload.single('file')  , uploadDocument);

export default routes;