#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { JSHINT } from 'jshint';

// Read JSHint configuration
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const configPath = path.join(__dirname, '.jshintrc-clean.json');
const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));

// Read ignore patterns
const ignorePath = path.join(__dirname, '.jshintignore');
const ignorePatterns = fs.readFileSync(ignorePath, 'utf8')
  .split('\n')
  .filter(line => line.trim() && !line.startsWith('#'))
  .map(pattern => pattern.trim());

function shouldIgnore(filePath) {
  return ignorePatterns.some(pattern => {
    const regex = new RegExp(
      pattern
        .replace(/\./g, '\\.')
        .replace(/\*/g, '.*')
        .replace(/\?/g, '.')
    );
    return regex.test(filePath);
  });
}

function walkDir(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const relativePath = path.relative(__dirname, filePath);
    
    if (shouldIgnore(relativePath)) {
      return;
    }
    
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      walkDir(filePath, fileList);
    } else if (/\.(js|jsx|ts|tsx)$/.test(file)) {
      fileList.push(filePath);
    }
  });
  
  return fileList;
}

// Get all files to lint
const srcPath = path.join(__dirname, 'src');
const files = walkDir(srcPath);

const results = {};

// Process each file
files.forEach(file => {
  const relativePath = path.relative(__dirname, file);
  const content = fs.readFileSync(file, 'utf8');
  
  JSHINT(content, config);
  
  if (JSHINT.errors.length > 0) {
    results[relativePath] = JSHINT.errors.map(error => {
      if (!error) return null;
      return {
        line: error.line,
        column: error.character,
        message: error.reason,
        code: error.code,
        evidence: error.evidence
      };
    }).filter(Boolean);
  }
});

// Write report
const reportPath = path.join(__dirname, 'jshint-report.json');
fs.writeFileSync(reportPath, JSON.stringify(results, null, 2), 'utf8');

console.log(`JSHint report generated: ${reportPath}`);
console.log(`Files linted: ${files.length}`);
console.log(`Files with issues: ${Object.keys(results).length}`);
