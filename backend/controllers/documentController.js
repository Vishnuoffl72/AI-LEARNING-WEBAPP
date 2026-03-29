import fs from 'fs/promises';
import Document from '../models/Document.js'
import User from '../models/User.js';
import { extractTextFromPdf } from '../utils/pdfParser.js';
import mongoose from 'mongoose';

/// upload document
/// post
/// api/documents/upload
export const uploadDocument = async (req, res, next) =>{
    try {
        console.log(req.file);
        if(!req.file){
            return res.status(400).json({
                success: false,
                message: "Please upload PDF file",
                statusCode: 400
            })
        };

        const { title } = req.body;
        if(!title){
            await fs.unlink(req.file.path);
            return res.status(400).json({
                success: false,
                message: "Please provide title for file",
                statusCode: 400
            })
        };

        const baseUrl = `http://localhost:${process.env.PORT || 8000}`;
        const fileUrl = `${baseUrl}/uploads/documents/${req.file.filename}`;

        const document = await Document.create({
            userid: req.user._id,
            title: title,
            filename: req.file.originalname,
            filepath: fileUrl,
            filesize: req.file.size,
            status: "processing"
        });
        processPdf(document._id, req.file.path).catch((error)=>{
            console.log("error while process PDF", error.message);
        })

        res.status(201).json({
            success: true,
            data: document,
            message: "document created successfully",
            statusCode: 201
        })
        
    } catch (error) {
        if(req.file){
            await fs.unlink(req.file.path).catch(()=> {})
        }
        console.error("error on upload documents", error.message);
    }
}

const processPdf = async (documentId, filePath ) =>{
    try {
        const { text } = await extractTextFromPdf(filePath);

        await Document.findByIdAndUpdate(documentId,{
            extractedtext: text,
            status: 'success'
        });

        console.log(`Document ${documentId} processed successfully`);
    } catch (error) {
        console.error("error in processPdf", error.message);

        await Document.findByIdAndUpdate(documentId,{
            status: 'failed'
        });
    }
}

/// Get all documents belongs to user
/// Get
/// api/documents/associatedDocuments
export const getUserDocument = async (req, res, next) => {
    try {
        const document = await Document.aggregate([
            {
                $match : { userid: new mongoose.Types.ObjectId(req.user._id)}
            },
            {
                $lookup:{
                    from: 'FlashCard',
                    localField: '_id',
                    foreignField:'documentid',
                    as: 'flashCardSets'
                }
            },
            {
                $lookup:{
                    from: 'Quize',
                    localField: '_id',
                    foreignField: 'documentid',
                    as: "quizesets"
                }
            },
            {
                $addFields:{
                    flashCardSize: { $size: "$flashCardSets"},
                    quizeSize: { $size: "$quizesets"}
                }
            },
            {
                $project:{
                    extractedtext: 0,
                    chunks: 0,
                    flashCardSets: 0,
                    quizesets: 0
                }
            },
            {
                $sort: { uploaddate: -1}
            }
        ]);

        res.status(200).json({
            success: true,
            documentCount: document.length,
            data: document
        })
    } catch (error) {
        console.error("error from get user documents", error.message);
        next(error);
    }
}

/// Get document by id of associated user
/// Get
/// api/documents/document/:id
export const getDocument = async (req, res, next) =>{
    try {
        const document = await Document.findOne({
            _id : req.params.id,
            userid: req.user._id
        })

        if(!document){
            return res.status(401).json({
                success: false,
                message: "document not found",
                statusCode: 401
            })
        }

        //Later code to get associated flashcards and quizes

        res.status(200).json({
            success: true,
            data: document,
        });
    } catch (error) {
        console.error("error in get particular document", error.message);
        next();
    }
}

/// Delete document by id
/// delete
/// api/documents/document/:id
export const deleteDocument = async (req, res, next) => {
    try {
        const document = await Document.findOne({
            _id: req.params.id,
            userid: req.user._id
        });

        if(!document){
            return res.status(401).json({
                success: false,
                message: "document not found",
                statusCode: 401
            })
        };

        await fs.unlink(document.filepath).catch(() => {});
        await document.deleteOne();

        res.status(200).json({
            success: true,
            message: "document deleted successfully"
        })
    } catch (error) {
        console.error("erro in delete document", error.message);
        next();
    }
}