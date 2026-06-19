const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { 
  createReport, 
  getReports, 
  getMyReports, 
  updateReportStatus, 
  downloadPDF,
  viewPDF,
  updateReport
} = require('../controllers/reportController');
const { protect, admin, client } = require('../middleware/auth');

// Setup multer for PDF uploads
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, 'uploads/');
  },
  filename(req, file, cb) {
    cb(null, `${req.user._id}-${Date.now()}${path.extname(file.originalname)}`);
  },
});

const upload = multer({
  storage,
  fileFilter: function (req, file, cb) {
    const filetypes = /pdf/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);

    if (extname && mimetype) {
      return cb(null, true);
    } else {
      cb('PDFs only!');
    }
  },
});

router.route('/')
  .get(protect, admin, getReports)
  .post(protect, client, upload.single('pdfFile'), createReport);

router.route('/myreports')
  .get(protect, client, getMyReports);

router.route('/:id')
  .put(protect, client, upload.single('pdfFile'), updateReport);

router.route('/:id/status')
  .put(protect, admin, updateReportStatus);

router.route('/download/:filename')
  .get(protect, downloadPDF);

router.route('/view/:filename')
  .get(protect, viewPDF);

module.exports = router;
