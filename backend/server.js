const express = require('express');
const cors = require('cors');
const { google } = require('googleapis');
require('dotenv').config();

const app = express();

// ✅ Allow all origins for testing (will fix later)
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  credentials: true
}));

app.use(express.json());

// Log all requests
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

const SPREADSHEET_ID = process.env.SHEET_ID;

if (!SPREADSHEET_ID) {
  console.error('❌ ERROR: SHEET_ID is not set in .env file!');
  process.exit(1);
}

console.log(`📊 Using Spreadsheet ID: ${SPREADSHEET_ID}`);

// Initialize Google Sheets API
const auth = new google.auth.GoogleAuth({
  keyFile: './credentials.json',
  scopes: ['https://www.googleapis.com/auth/spreadsheets'],
});

const sheets = google.sheets({ version: 'v4', auth });
console.log('✅ Google Sheets API initialized');

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    spreadsheetId: SPREADSHEET_ID,
    timestamp: new Date().toISOString()
  });
});

// Ensure headers exist
async function ensureHeaders() {
  try {
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: 'Sheet1!A1:N1',
    });
    
    if (!response.data.values || response.data.values.length === 0) {
      console.log('�� Creating headers...');
      await sheets.spreadsheets.values.update({
        spreadsheetId: SPREADSHEET_ID,
        range: 'Sheet1!A1',
        valueInputOption: 'RAW',
        resource: {
          values: [['sessionId', 'step', 'fullName', 'phone', 'email', 
                   'businessName', 'industry', 'businessSize', 'goals', 
                   'budget', 'timeline', 'status', 'createdAt', 'updatedAt']]
        }
      });
      console.log('✅ Headers created');
    }
    return true;
  } catch (error) {
    console.error('❌ Error ensuring headers:', error.message);
    return false;
  }
}

// Find existing session
async function findSession(sessionId) {
  try {
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: 'Sheet1!A:A',
    });

    const rows = response.data.values || [];
    for (let i = 1; i < rows.length; i++) {
      if (rows[i] && rows[i][0] === sessionId) {
        return i;
      }
    }
    return -1;
  } catch (error) {
    console.error('❌ Error finding session:', error.message);
    return -1;
  }
}

// Save form data
app.post('/api/save-form', async (req, res) => {
  console.log('📥 Received request:', req.body);
  
  try {
    const { sessionId, step, data } = req.body;
    
    if (!sessionId) {
      return res.status(400).json({ success: false, error: 'sessionId is required' });
    }
    
    await ensureHeaders();
    
    const rowIndex = await findSession(sessionId);
    console.log(`📊 Row: ${rowIndex === -1 ? 'new' : rowIndex}`);
    
    const values = [
      sessionId,
      step || 1,
      data?.fullName || '',
      data?.phone || '',
      data?.email || '',
      data?.businessName || '',
      data?.industry || '',
      data?.businessSize || '',
      Array.isArray(data?.goals) ? data.goals.join(', ') : (data?.goals || ''),
      data?.budget || '',
      data?.timeline || '',
      step === 5 ? 'completed' : 'draft',
      new Date().toISOString(),
      new Date().toISOString()
    ];

    if (rowIndex === -1) {
      await sheets.spreadsheets.values.append({
        spreadsheetId: SPREADSHEET_ID,
        range: 'Sheet1!A:N',
        valueInputOption: 'USER_ENTERED',
        resource: { values: [values] }
      });
      console.log('✅ Row appended');
    } else {
      const range = `Sheet1!A${rowIndex + 1}:N${rowIndex + 1}`;
      await sheets.spreadsheets.values.update({
        spreadsheetId: SPREADSHEET_ID,
        range: range,
        valueInputOption: 'USER_ENTERED',
        resource: { values: [values] }
      });
      console.log('✅ Row updated');
    }

    res.json({ success: true, message: 'Data saved successfully' });
    
  } catch (error) {
    console.error('❌ Error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Backend running on port ${PORT}`);
  console.log(`📊 Sheet ID: ${SPREADSHEET_ID}`);
  console.log(`🌐 http://localhost:${PORT}/api/health`);
});


// Save payment data to "Payments" sheet
app.post('/api/save-payment', async (req, res) => {
  console.log('📥 Received payment:', req.body);
  
  try {
    const { 
      sessionId, fullName, businessName, email, phone, 
      plan, amount, paymentMethod, status, transactionRef, date 
    } = req.body;
    
    // Ensure the Payments sheet exists
    try {
      await sheets.spreadsheets.values.get({
        spreadsheetId: SPREADSHEET_ID,
        range: 'Payments!A1',
      });
    } catch (error) {
      // Create Payments sheet if it doesn't exist
      await sheets.spreadsheets.values.update({
        spreadsheetId: SPREADSHEET_ID,
        range: 'Payments!A1',
        valueInputOption: 'RAW',
        resource: {
          values: [['Session ID', 'Full Name', 'Business Name', 'Email', 'Phone', 
                   'Plan', 'Amount (₦)', 'Payment Method', 'Status', 'Transaction Ref', 'Date']]
        }
      });
      console.log('✅ Payments sheet created');
    }
    
    // Get the next available row
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: 'Payments!A:A',
    });
    
    const rows = response.data.values || [];
    const nextRow = rows.length + 1;
    
    // Append payment data
    await sheets.spreadsheets.values.update({
      spreadsheetId: SPREADSHEET_ID,
      range: `Payments!A${nextRow}`,
      valueInputOption: 'USER_ENTERED',
      resource: {
        values: [[
          sessionId || '',
          fullName || '',
          businessName || '',
          email || '',
          phone || '',
          plan || '',
          amount || 0,
          paymentMethod || '',
          status || 'pending',
          transactionRef || '',
          date || new Date().toISOString()
        ]]
      }
    });
    
    res.json({ 
      success: true, 
      message: 'Payment data saved successfully',
      row: nextRow
    });
    
  } catch (error) {
    console.error('❌ Error saving payment:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});