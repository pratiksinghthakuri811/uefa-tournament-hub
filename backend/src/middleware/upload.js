import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import multer from "multer";
import { UPLOAD_ROOT } from "../config/paths.js";
import { AppError } from "../utils/AppError.js";

const IMAGE_TYPES = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp"
};

const PDF_TYPES = {
    "application/pdf": ".pdf"
};

function createUploader({ folder, types, maxSize, field, errorLabel }) {
    const directory = path.join(UPLOAD_ROOT, folder);
    fs.mkdirSync(directory, { recursive: true });

    const upload = multer({
        storage: multer.diskStorage({
            destination: directory,
            filename: (req, file, cb) => {
                cb(null, crypto.randomUUID() + types[file.mimetype]);
            }
        }),
        limits: { fileSize: maxSize, files: 1 },
        fileFilter: (req, file, cb) => {
            if (!types[file.mimetype]) {
                return cb(new AppError(errorLabel, 400));
            }
            cb(null, true);
        }
    });

    return upload.single(field);
}

/**
 * Accepts a single JPG, PNG, or WebP profile image up to 2 MB under field "avatar".
 */
export const uploadAvatar = createUploader({
    folder: "avatars",
    types: IMAGE_TYPES,
    maxSize: 2 * 1024 * 1024,
    field: "avatar",
    errorLabel: "Only JPG, PNG, or WebP images are allowed"
});

/**
 * Accepts a single PDF document up to 5 MB under field "file".
 */
export const uploadPdf = createUploader({
    folder: "documents",
    types: PDF_TYPES,
    maxSize: 5 * 1024 * 1024,
    field: "file",
    errorLabel: "Only PDF documents are allowed"
});
