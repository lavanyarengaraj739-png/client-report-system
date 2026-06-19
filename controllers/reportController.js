const Report = require('../models/Report');
const path = require('path');
const fs = require('fs');

// @desc    Create new report
// @route   POST /api/reports
// @access  Private/Client
const createReport = async (req, res) => {
  try {
    const { title, description, category, reportType, remarks } = req.body;

    let pdfFile = null;

    if (reportType === 'PDF') {
      if (!req.file) {
        return res.status(400).json({ message: 'PDF file is required for PDF report type' });
      }
      pdfFile = req.file.filename;
    }

    const report = new Report({
      clientId: req.user._id,
      title,
      description,
      category,
      reportType,
      pdfFile,
      remarks,
      status: 'Submitted'
    });

    const createdReport = await report.save();
    res.status(201).json(createdReport);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get all reports (Admin)
// @route   GET /api/reports
// @access  Private/Admin
const getReports = async (req, res) => {
  try {
    const reports = await Report.find({}).populate('clientId', 'name email').sort({ createdAt: -1 });
    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get client's reports
// @route   GET /api/reports/myreports
// @access  Private/Client
const getMyReports = async (req, res) => {
  try {
    const reports = await Report.find({ clientId: req.user._id }).sort({ createdAt: -1 });
    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Update report status
// @route   PUT /api/reports/:id/status
// @access  Private/Admin
const updateReportStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const report = await Report.findById(req.params.id);

    if (report) {
      report.status = status;
      const updatedReport = await report.save();
      res.json(updatedReport);
    } else {
      res.status(404).json({ message: 'Report not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Download PDF report
// @route   GET /api/reports/download/:filename
// @access  Private
const downloadPDF = async (req, res) => {
  try {
    const file = path.join(__dirname, '../uploads', req.params.filename);
    
    if (fs.existsSync(file)) {
      res.download(file);
    } else {
      res.status(404).json({ message: 'File not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    View PDF report inline
// @route   GET /api/reports/view/:filename
// @access  Private
const viewPDF = async (req, res) => {
  try {
    const file = path.join(__dirname, '../uploads', req.params.filename);
    
    if (fs.existsSync(file)) {
      res.sendFile(file);
    } else {
      res.status(404).json({ message: 'File not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Update a report
// @route   PUT /api/reports/:id
// @access  Private/Client
const updateReport = async (req, res) => {
  try {
    const { title, description, category, remarks } = req.body;
    const report = await Report.findById(req.params.id);

    if (report) {
      // Check if report belongs to client
      if (report.clientId.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized to update this report' });
      }

      // Optional: Only allow updates if status is 'Submitted'
      // if (report.status !== 'Submitted') {
      //   return res.status(400).json({ message: 'Cannot update a reviewed or rejected report' });
      // }

      report.title = title || report.title;
      report.description = description || report.description;
      report.category = category || report.category;
      report.remarks = remarks !== undefined ? remarks : report.remarks;

      if (req.file) {
        report.pdfFile = req.file.filename;
        report.reportType = 'PDF';
      }

      const updatedReport = await report.save();
      res.json(updatedReport);
    } else {
      res.status(404).json({ message: 'Report not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  createReport,
  getReports,
  getMyReports,
  updateReportStatus,
  downloadPDF,
  viewPDF,
  updateReport,
};
