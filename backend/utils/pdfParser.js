import fs from 'fs/promises';
import { PDFParse } from 'pdf-parse';

export const extractTextFromPdf = async (filePath) =>{
    try {
        const binaryData = await fs.readFile(filePath);

        const parsedPdf = new PDFParse(new Uint8Array(binaryData));
        const rawText = await parsedPdf.getText();

        return{
            success: true,
            data:{
                text: rawText.text,
                numPages: rawText.numPages,
                info: rawText.info
            }
        };
    } catch (error) {
        console.error("error from extract text from pdf", error.message);
    }
}