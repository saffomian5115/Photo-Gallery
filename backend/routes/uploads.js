import express from 'express'
import multer from 'multer'
import sharp from 'sharp'
import path from 'path'
import { promiseDb } from '../db.js'

const router = express.Router();

const storage = multer.diskStorage({
    destination: (req, file, cb)=>{
        cb(null, 'uploads/originals')
    },
    filename: (req, file, cb)=>{
        const uniqueName = Date.now()+path.extname(file.originalname);
        cb(null, uniqueName)
    }
})

const fileFilter = (req, file, cb)=>{
    const allowed = /png|jpg|jpeg|gif/;
    const ext = path.extname(file.originalname);
    if(allowed.test(ext)){
        cb(null, true)
    }
    else {
        cb(new Error('This file type is not allowed.'), false)
    }
}

const uploads = multer({
    storage:storage,
    fileFilter:fileFilter,
    limits:{fileSize:10*1024*1024}
})

router.post('/', uploads.array('images', 10), async (req, res)=>{
    try {
        const files = req.files;
        if (!files || files.length === 0) {
            return res.status(400).json({error: 'No files uploaded'})
        }

        for(const file of files){
            const thumbUrl = `uploads/thumbnails/thumb-${file.filename}`;
            const {filename, size, mimetype, path: filePath} = file;

            await sharp(file.path)
            .resize(200)
            .toFile(thumbUrl)

            await promiseDb.query(
                'insert into gallery (filename, url, thumbUrl, size, type) values (?,?,?,?,?)',
                [filename, filePath, thumbUrl, size, mimetype]
            )
        }
        res.json({message:'upload successfully'})
    } catch (err) {
        console.error('Upload error:', err);
        if (!res.headersSent) {
            res.status(500).json({error: err.message || err})
        }
    }
})

export default router;