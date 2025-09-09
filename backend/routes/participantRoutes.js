const express = require('express');
const QRCode = require('qrcode');
const Participant = require('../models/Participant');
const { exportToExcel } = require('../utils/exportExcel');

const router = express.Router();

// Register a new participant
router.post('/register', async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }

    // Check if email already exists
    const existingParticipant = await Participant.findOne({ email });
    if (existingParticipant) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    // Generate registration ID
    const registrationId = 'REG' + Date.now() + Math.floor(Math.random() * 1000);

    // Generate QR code data
    const qrData = JSON.stringify({
      registrationId,
      email,
      name
    });

    // Generate QR code image (Base64)
    const qrCodeImage = await QRCode.toDataURL(qrData, {
      width: 300,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      }
    });

    // Create new participant
    const participant = new Participant({
      name,
      email,
      registrationId,
      qrCode: qrCodeImage
    });

    await participant.save();

    res.status(201).json({
      success: true,
      message: 'Registration successful!',
      participant: {
        name: participant.name,
        email: participant.email,
        registrationId: participant.registrationId,
        qrCode: participant.qrCode
      }
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed. Please try again.' });
  }
});

// Mark attendance via QR scan
router.post('/attendance', async (req, res) => {
  try {
    const { qrData } = req.body;

    if (!qrData) {
      return res.status(400).json({ error: 'QR data is required' });
    }

    // Parse QR data
    let parsedData;
    try {
      parsedData = JSON.parse(qrData);
    } catch (parseError) {
      return res.status(400).json({ error: 'Invalid QR code format' });
    }

    const { registrationId, email } = parsedData;

    if (!registrationId || !email) {
      return res.status(400).json({ error: 'Invalid QR code data' });
    }

    // Find participant
    const participant = await Participant.findOne({ 
      registrationId, 
      email 
    });

    if (!participant) {
      return res.status(404).json({ error: 'Participant not found' });
    }

    // Check if already marked
    if (participant.attendance.status) {
      return res.status(200).json({
        success: true,
        message: 'Attendance already marked',
        alreadyMarked: true,
        participant: {
          name: participant.name,
          email: participant.email,
          registrationId: participant.registrationId,
          attendanceTime: participant.attendance.timestamp
        }
      });
    }

    // Mark attendance
    participant.attendance.status = true;
    participant.attendance.timestamp = new Date();
    await participant.save();

    res.status(200).json({
      success: true,
      message: 'Attendance marked successfully!',
      alreadyMarked: false,
      participant: {
        name: participant.name,
        email: participant.email,
        registrationId: participant.registrationId,
        attendanceTime: participant.attendance.timestamp
      }
    });

  } catch (error) {
    console.error('Attendance error:', error);
    res.status(500).json({ error: 'Failed to mark attendance. Please try again.' });
  }
});

// Get all participants
router.get('/', async (req, res) => {
  try {
    const participants = await Participant.find()
      .select('-qrCode')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: participants.length,
      participants
    });

  } catch (error) {
    console.error('Fetch participants error:', error);
    res.status(500).json({ error: 'Failed to fetch participants' });
  }
});

// Export to Excel
router.get('/export', async (req, res) => {
  try {
    const participants = await Participant.find().sort({ createdAt: -1 });
    
    const buffer = await exportToExcel(participants);
    
    res.setHeader('Content-Disposition', 'attachment; filename=attendance_report.xlsx');
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    
    res.send(buffer);

  } catch (error) {
    console.error('Export error:', error);
    res.status(500).json({ error: 'Failed to export data' });
  }
});

module.exports = router;