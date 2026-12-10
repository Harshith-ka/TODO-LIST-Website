import multer from 'multer';
import path from 'path';

const storage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, 'uploads/');
    },
    filename(req, file, cb) {
        cb(
            null,
            `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`
        );
    },
});

function checkFileType(file: Express.Multer.File, cb: multer.FileFilterCallback) {
    const filetypes = /jpg|jpeg|png/;
    const extname = filetypes.test(
        path.extname(file.originalname).toLowerCase()
    );
    const mimetype = filetypes.test(file.mimetype);

    if (extname && mimetype) {
        return cb(null, true);
    } else {
        cb(new Error('Images only!'));
    }
}

const upload = multer({
    storage, // We will use memory storage generally for cloud uploads, but disk is easier for temp.
    // Switching to memory storage for direct buffer upload to cloudinary usually better.
    // Let's use memory storage.
});

const memoryStorage = multer.memoryStorage();
const uploadMemory = multer({
    storage: memoryStorage,
    fileFilter: function (req, file, cb) {
        checkFileType(file, cb);
    },
});

export default uploadMemory;
