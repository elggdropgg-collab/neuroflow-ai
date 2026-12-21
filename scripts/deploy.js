const ghPages = require('gh-pages');
const fs = require('fs');
const path = require('path');

// Read package.json to get repository info
const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf-8'));

// Get repository from git config
const { execSync } = require('child_process');

try {
  const remote = execSync('git remote get-url origin', { encoding: 'utf-8' }).trim();
  const parts = remote.split('/');
  const owner = parts[parts.length - 2];
  const repo = parts[parts.length - 1];

  console.log(`Deploying to ${owner}/${repo}`);

  // Deploy the root directory
  ghPages.publish('.', {
    message: 'Deploy site to GitHub Pages',
    remote: remote
  });

  console.log('Deployment successful!');
} catch (error) {
  console.error('Deployment failed:', error.message);
}