import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

// Fix trailing spaces in all JSX files before building
function fixImageUrls() {
  const srcDir = path.join(process.cwd(), 'src');
  
  function processDir(dir) {
    const items = fs.readdirSync(dir);
    for (const item of items) {
      const fullPath = path.join(dir, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        processDir(fullPath);
      } else if (item.endsWith('.jsx') || item.endsWith('.js')) {
        let content = fs.readFileSync(fullPath, 'utf8');
        // Remove trailing spaces before closing quotes in URLs
        const original = content;
        content = content.replace(/(https:\/\/[^\s'"]+)\s+(['"])/g, '$1$2');
        if (content !== original) {
          fs.writeFileSync(fullPath, content, 'utf8');
          console.log(`Fixed trailing spaces in: ${fullPath}`);
        }
      }
    }
  }
  
  if (fs.existsSync(srcDir)) {
    processDir(srcDir);
  }
}

try {
  // Fix any trailing spaces in image URLs
  console.log('Checking for trailing spaces in URLs...');
  fixImageUrls();

  // Clean old dist folder
  console.log('Cleaning dist folder...');
  if (fs.existsSync('dist')) {
    fs.rmSync('dist', { recursive: true, force: true });
  }

  // Build
  console.log('Building...');
  execSync('npm run build', { stdio: 'inherit', shell: true });

  // Deploy
  console.log('Deploying...');
  const deployCommand = `
    cd dist &&
    git init &&
    git add . &&
    git commit -m "deploy" &&
    git branch -M gh-pages &&
    (git remote get-url origin >nul 2>&1 || git remote add origin https://github.com/1Daniel5/Airlens.git) &&
    git push -f origin gh-pages &&
    cd ..
  `;

  execSync(deployCommand, { stdio: 'inherit', shell: true });

  console.log('\n Deployed successfully!');
  console.log(' Visit: https://1Daniel5.github.io/Airlens');
} catch (error) {
  console.error('\n Deploy failed:', error.message);
}