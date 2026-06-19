const mongoose = require('mongoose');

const reportSchema = mongoose.Schema(
  {
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    reportType: {
      type: String,
      enum: ['Text', 'PDF'],
      required: true,
    },
    pdfFile: {
      type: String,
      required: function() {
        return this.reportType === 'PDF';
      }
    },
    remarks: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['Submitted', 'Reviewed', 'Rejected'],
      default: 'Submitted',
    },
  },
  {
    timestamps: true,
  }
);

const Report = mongoose.model('Report', reportSchema);

module.exports = Report;
