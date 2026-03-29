import express from 'express';
import protect from '../middleware/auth.js';
import { deleteDocument, getDocument, getUserDocument, uploadDocument } from '../controllers/documentController.js';
import upload from '../config/multer.js';

const routes = express.Router();

routes.use(protect);

routes.post('/upload',upload.single('file')  , uploadDocument);
routes.get('/associatedDocuments', getUserDocument);
routes.get('/document/:id', getDocument);
routes.delete('/document/:id', deleteDocument);

export default routes;