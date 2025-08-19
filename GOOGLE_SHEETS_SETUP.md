# Google Sheets Integration Setup Guide

This guide will help you set up Google Sheets as a backend service for your DigitalCraft Studio contact form.

## Prerequisites
- A Google account
- Basic knowledge of Google Sheets
- Your website hosted on Firebase (already completed)

## Step 1: Create Google Sheet

1. **Go to [Google Sheets](https://sheets.google.com)**
2. **Create a new spreadsheet** with the name "DigitalCraft Studio - Contact Form"
3. **Set up the following columns in the first row:**

| A | B | C | D | E | F | G | H | I | J | K | L | M |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Timestamp | First Name | Last Name | Email | Phone | Company | Service | Resume Plan | Budget | Timeline | Message | Newsletter | Privacy |

4. **Format the header row** (make it bold, add background color)

## Step 2: Set up Google Apps Script

1. **In your Google Sheet, go to Extensions → Apps Script**
2. **Replace the default code** with the following:

```javascript
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);
    
    const timestamp = new Date();
    const rowData = [
      timestamp,
      data.firstName || '',
      data.lastName || '',
      data.email || '',
      data.phone || '',
      data.company || '',
      data.service || '',
      data.resumePlan || '',
      data.budget || '',
      data.timeline || '',
      data.message || '',
      data.newsletter ? 'Yes' : 'No',
      data.privacy ? 'Yes' : 'No'
    ];
    
    sheet.appendRow(rowData);
    
    return ContentService
      .createTextOutput(JSON.stringify({ success: true, message: 'Data saved successfully' }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput('Google Sheets API is working!')
    .setMimeType(ContentService.MimeType.TEXT);
}
```

3. **Save the script** (Ctrl+S or Cmd+S)
4. **Click "Deploy" → "New deployment"**
5. **Choose "Web app"**
6. **Set the following options:**
   - **Execute as:** Me
   - **Who has access:** Anyone
7. **Click "Deploy"**
8. **Copy the deployment URL** (you'll need this for the next step)

## Step 3: Update Your Website Configuration

1. **Open the `config.js` file** in your project
2. **Replace `YOUR_GOOGLE_APPS_SCRIPT_URL_HERE`** with your actual deployment URL
3. **Save the file**

Example:
```javascript
GOOGLE_SHEETS: {
    SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbz.../exec',
    ENABLED: true
}
```

## Step 4: Test the Integration

1. **Deploy your updated website to Firebase**
2. **Fill out the contact form** on your live website
3. **Submit the form**
4. **Check your Google Sheet** - you should see a new row with the submitted data

## Step 5: Customize (Optional)

### Add Email Notifications
You can modify the Google Apps Script to send email notifications when forms are submitted:

```javascript
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);
    
    // Save to sheet
    const timestamp = new Date();
    const rowData = [/* ... your existing rowData ... */];
    sheet.appendRow(rowData);
    
    // Send email notification
    const subject = `New Contact Form Submission - ${data.service}`;
    const body = `
      New contact form submission:
      
      Name: ${data.firstName} ${data.lastName}
      Email: ${data.email}
      Phone: ${data.phone}
      Company: ${data.company}
      Service: ${data.service}
      Message: ${data.message}
      
      Submitted at: ${timestamp}
    `;
    
    MailApp.sendEmail('your-email@domain.com', subject, body);
    
    return ContentService
      .createTextOutput(JSON.stringify({ success: true, message: 'Data saved successfully' }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

### Add Data Validation
You can add validation in the Google Apps Script:

```javascript
function validateData(data) {
  const errors = [];
  
  if (!data.email || !data.email.includes('@')) {
    errors.push('Invalid email address');
  }
  
  if (!data.firstName || data.firstName.trim().length < 2) {
    errors.push('First name is required and must be at least 2 characters');
  }
  
  if (!data.message || data.message.trim().length < 10) {
    errors.push('Message must be at least 10 characters long');
  }
  
  return errors;
}
```

## Troubleshooting

### Common Issues:

1. **"Script URL not accessible"**
   - Make sure you set "Who has access" to "Anyone"
   - Check if the script is deployed correctly

2. **"CORS error"**
   - The current setup uses `mode: 'no-cors'` which handles this
   - If you need to read responses, you'll need to handle CORS differently

3. **"Data not appearing in sheet"**
   - Check the browser console for errors
   - Verify the Google Apps Script is working by testing the GET endpoint
   - Make sure your deployment URL is correct

4. **"Form submission fails"**
   - Check if the Google Apps Script is accessible
   - Verify the form data structure matches what the script expects

### Testing the Google Apps Script:

1. **Copy your deployment URL**
2. **Paste it in a browser**
3. **You should see:** "Google Sheets API is working!"

## Security Considerations

- **Anyone with the script URL can submit data** - this is fine for public contact forms
- **Consider rate limiting** if you expect high traffic
- **Monitor your sheet** for spam submissions
- **Regularly backup your data**

## Next Steps

Once everything is working:

1. **Set up email notifications** for new submissions
2. **Create automated responses** to customers
3. **Set up data analysis** and reporting
4. **Integrate with other services** (CRM, email marketing, etc.)

## Support

If you encounter issues:
1. Check the browser console for JavaScript errors
2. Verify your Google Apps Script deployment
3. Test the script URL directly in a browser
4. Check the Google Apps Script execution logs

---

**Congratulations!** You now have a fully functional contact form that saves data to Google Sheets. This gives you a free, powerful backend service without needing a traditional server.
