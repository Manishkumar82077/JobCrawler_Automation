import fs from 'fs';
const DB = './processed_jobs.json';

export function isDuplicate(url: string): boolean {
  try {
    let content = "";
    
    if (!fs.existsSync(DB)) {
      fs.writeFileSync(DB, '[]', 'utf-8');
      content = '[]';
    } else {
      content = fs.readFileSync(DB, 'utf-8').trim();
    }

    // This regex removes non-printable characters (like the  you see)
    const cleanContent = content.replace(/[^\x20-\x7E]/g, "");
    
    // If the file is empty or just whitespace after cleaning
    if (!cleanContent || cleanContent === "") {
      fs.writeFileSync(DB, '[]', 'utf-8');
      return false;
    }

    const processed: string[] = JSON.parse(cleanContent);
    
    if (processed.includes(url)) {
      return true;
    }

    processed.push(url);
    // Write back with explicit utf-8 encoding
    fs.writeFileSync(DB, JSON.stringify(processed.slice(-1000)), 'utf-8');
    return false;
    
  } catch (error) {
    console.error("⚠️ Dedupe File Corrupted, Resetting...");
    fs.writeFileSync(DB, '[]', 'utf-8');
    return false;
  }
}