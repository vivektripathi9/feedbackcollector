const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const mongoose = require('mongoose');
const Lead = require('../models/Lead');
const nodemailer = require('nodemailer');

// Create Nodemailer transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT || 587,
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

// Form submission route
router.post('/submit', [
  body('fullName')
    .trim()
    .notEmpty().withMessage('Full name is required'),
  body('phoneNumber')
    .trim()
    .notEmpty().withMessage('Phone number is required'),
  body('email')
    .optional({ checkFalsy: true })
    .isEmail().withMessage('Invalid email'),
  body('message')
    .trim()
    .notEmpty().withMessage('Message is required')
], async (req, res) => {
  try {
    // Check MongoDB connection (warn but don't block if not connected)
    if (mongoose.connection.readyState !== 1) {
      console.warn('MongoDB is not connected. ReadyState:', mongoose.connection.readyState);
      console.warn('Form will still be processed, but data will not be saved to database.');
      // Continue processing - email will still be sent
    }

    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { fullName, phoneNumber, email, message } = req.body;

    // Save to MongoDB (only if connected)
    if (mongoose.connection.readyState === 1) {
      try {
        const lead = new Lead({
          fullName,
          phoneNumber,
          email: email || undefined,
          message
        });
        await lead.save();
        console.log('Lead saved to MongoDB successfully');
      } catch (dbError) {
        console.error('Error saving to MongoDB:', dbError);
        // Continue even if database save fails
      }
    }

    // Send email notification
    const mailOptions = {
      from: process.env.SMTP_USER,
      to: process.env.CLIENT_EMAIL,
      subject: 'New Lead Form Submission',
      html: `
        <h2>New Lead Form Submission</h2>
        <p><strong>Full Name:</strong> ${fullName}</p>
        <p><strong>Phone Number:</strong> ${phoneNumber}</p>
        <p><strong>Email:</strong> ${email || 'Not provided'}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
        <hr>
        <p><small>Submitted at: ${new Date().toLocaleString()}</small></p>
      `
    };

    try {
      await transporter.sendMail(mailOptions);
      console.log('Email sent successfully');
    } catch (emailError) {
      console.error('Error sending email:', emailError);
      // Don't fail the request if email fails, just log it
    }

    // Return success response (frontend will handle redirect)
    res.status(200).json({
      success: true,
      message: 'Form submitted successfully'
    });

  } catch (error) {
    console.error('Error processing form submission:', error);
    console.error('Error details:', error.message);
    console.error('Error stack:', error.stack);
    res.status(500).json({
      success: false,
      message: 'An error occurred while processing your submission. Please try again.',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

module.exports = router;

