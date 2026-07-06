// Seeds the database from database-setup.sql using the credentials in .env.
// Run with: node scripts/seed-db.mjs
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
dotenv.config({ path: path.join(root, '.env') });

const sql = readFileSync(path.join(root, 'database-setup.sql'), 'utf8');

const connection = await mysql.createConnection({
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '3306'),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  multipleStatements: true,
  connectTimeout: 15000,
});

console.log(`Connected to ${process.env.DB_HOST}/${process.env.DB_NAME} as ${process.env.DB_USER}`);
await connection.query(sql);
const [rows] = await connection.query('SELECT page, LENGTH(content) AS bytes, updated_at FROM site_content ORDER BY page');
console.table(rows);
await connection.end();
console.log('Seed complete.');
