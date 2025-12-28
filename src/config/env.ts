import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

dotenv.config();

// --------------------
// 1️⃣ Resolve environment
// --------------------
const ENV_NAME = process.env.ENV || 'qa';

// --------------------
// 2️⃣ Load environment JSON
// --------------------
const envJsonPath = path.resolve(
  __dirname,
  `../../tests/test-data/environments/${ENV_NAME}.json`
);

if (!fs.existsSync(envJsonPath)) {
  throw new Error(`❌ Environment file not found: ${envJsonPath}`);
}

const envJson = JSON.parse(fs.readFileSync(envJsonPath, 'utf-8'));

// --------------------
// 3️⃣ Export unified ENV object
// --------------------
export const ENV = {
  // from JSON
  BASE_URL: process.env.BASE_URL || envJson.baseUrl,
  USERS: envJson.users,

  // from .env
  BROWSER: process.env.BROWSER || 'chromium',
  HEADLESS: process.env.HEADLESS === 'true',
  CI: process.env.CI === 'true',
  EXECUTION: process.env.EXECUTION || 'local',

  BROWSERSTACK: {
    USERNAME: process.env.BROWSERSTACK_USERNAME,
    ACCESS_KEY: process.env.BROWSERSTACK_ACCESS_KEY
  },

  // metadata
  ENV_NAME
};
