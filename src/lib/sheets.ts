import { GoogleSpreadsheet } from 'google-spreadsheet';
import { JWT } from 'google-auth-library';
import 'dotenv/config';

export async function saveToSheets(data: any) {
  try {
    const auth = new JWT({
      email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      // This replace fix handles Windows/Unix newline differences in the .env key
      key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const doc = new GoogleSpreadsheet(process.env.GOOGLE_SHEET_ID!, auth);
    await doc.loadInfo();
    const sheet = doc.sheetsByIndex[0];

    // Map the JSON data to the columns in your sheet
    await sheet.addRow({
      title: data.title,
      company: data.company,
      match_score: data.match_score,
      location: data.location,
      remote: data.remote ? "Yes" : "No",
      tech_stack: Array.isArray(data.tech_stack) ? data.tech_stack.join(', ') : data.tech_stack,
      summary: data.summary,
      link: data.link,
      apply_recommendation: data.apply_recommendation,
      processed_at: new Date().toISOString()
    });
  } catch (error) {
    console.error("❌ Google Sheets Error:", error);
  }
}