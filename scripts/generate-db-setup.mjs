// Regenerates database-setup.sql from the defaultContent object in src/pages/api.ts.
// Run with: node scripts/generate-db-setup.mjs
import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = readFileSync(path.join(root, 'src', 'pages', 'api.ts'), 'utf8');

const start = source.indexOf('const defaultContent = {');
const end = source.indexOf('\n};', start);
if (start === -1 || end === -1) {
  throw new Error('Could not locate defaultContent in src/pages/api.ts');
}
const objectLiteral = source.slice(start + 'const defaultContent = '.length, end + 2);
// The literal is plain JS (no TS syntax), so it can be evaluated directly.
const defaultContent = eval(`(${objectLiteral})`);

const hex = (value) => Buffer.from(JSON.stringify(value), 'utf8').toString('hex');

const rows = Object.entries(defaultContent)
  .map(([page, value]) => `  ('${page}', UNHEX('${hex(value)}'))`)
  .join(',\n');

const sql = `-- Full database schema + content seed for Future Net Logistics
-- Content is stored PAGE-WISE: one row per page in site_content, keyed by "page".
-- Images are stored as BLOBs in site_images, served via GET /api/image/:id.
-- Content values are hex-encoded to avoid quote/escaping issues with the JSON payload.
-- GENERATED FILE: regenerate with "node scripts/generate-db-setup.mjs" instead of hand-editing.

CREATE TABLE IF NOT EXISTS site_content (
  page VARCHAR(50) PRIMARY KEY,
  content LONGTEXT NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS site_images (
  id INT AUTO_INCREMENT PRIMARY KEY,
  filename VARCHAR(255) NOT NULL,
  mimetype VARCHAR(100) NOT NULL,
  size INT NOT NULL,
  data LONGBLOB NOT NULL,
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO site_content (page, content)
VALUES
${rows}
ON DUPLICATE KEY UPDATE content = VALUES(content);
`;

writeFileSync(path.join(root, 'database-setup.sql'), sql, 'utf8');
console.log(`database-setup.sql written with ${Object.keys(defaultContent).length} content keys:`);
console.log(Object.keys(defaultContent).join(', '));
