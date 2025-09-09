const xlsx = require('xlsx');

const exportToExcel = async (participants) => {
  try {
    // Prepare data for Excel
    const excelData = participants.map((participant, index) => ({
      'S.No': index + 1,
      'Name': participant.name,
      'Email': participant.email,
      'Registration ID': participant.registrationId,
      'Attendance Status': participant.attendance.status ? 'Present' : 'Absent',
      'Attendance Time': participant.attendance.timestamp 
        ? new Date(participant.attendance.timestamp).toLocaleString()
        : 'Not Marked',
      'Registration Date': new Date(participant.createdAt).toLocaleString()
    }));

    // Create workbook and worksheet
    const workbook = xlsx.utils.book_new();
    const worksheet = xlsx.utils.json_to_sheet(excelData);

    // Set column widths
    worksheet['!cols'] = [
      { width: 8 },   // S.No
      { width: 20 },  // Name
      { width: 25 },  // Email
      { width: 15 },  // Registration ID
      { width: 15 },  // Attendance Status
      { width: 20 },  // Attendance Time
      { width: 20 }   // Registration Date
    ];

    // Add worksheet to workbook
    xlsx.utils.book_append_sheet(workbook, worksheet, 'Attendance Report');

    // Generate buffer
    const buffer = xlsx.write(workbook, { type: 'buffer', bookType: 'xlsx' });
    
    return buffer;

  } catch (error) {
    console.error('Excel export error:', error);
    throw new Error('Failed to generate Excel file');
  }
};

module.exports = { exportToExcel };