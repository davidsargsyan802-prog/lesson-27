const sharp = require('sharp');
const fs = require('fs').promises;

async function ConvertToWebP(req, res, next) {
    try {
        if (!req.file) {
            return next();
        }

        const webpfilename = req.file.filename + '.webp';
        const webpPath = `uploads/${webpfilename}`;

        await sharp(req.file.path).webp({ quality: 80 }).toFile(webpPath);

        await fs.unlink(req.file.path);

        req.file.filename = webpfilename;
        req.file.path = webpPath;

        next();
    } catch (error) {
        next(error)
    }
}

module.exports = ConvertToWebP;