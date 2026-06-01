const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(
      null,
      file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname)
    );
  }
});

const upload = multer({
     storage,
     fileFilter: (req, file, cb) => {
      const allowed = ['image/png', 'image/jpeg'];
        
      if (allowed.includes(file.mimetype)) {
        cb(null, true);
      } else {
        cb(new Error('Only PNG and JPEG images are allowed'));
      }
    },
    limits: {
        fileSize: 5 * 1024 * 1024
    }
 }).single('avatar');

module.exports = upload;