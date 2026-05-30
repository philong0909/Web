# Run this from the WebPKDT root folder after installing Git.
# Update the remote URL if needed.

$remoteUrl = 'https://github.com/philong0909/Web.git'

if (!(Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Error 'Git is not available in PATH. Please install Git first.'
    exit 1
}

Write-Host 'Initializing Git repository...'
git init

Write-Host 'Adding files...'
git add .

Write-Host 'Creating commit...'
git commit -m 'Prepare project for Render deployment' --allow-empty

Write-Host "Adding remote origin: $remoteUrl"
git remote remove origin 2>$null
git remote add origin $remoteUrl

Write-Host 'Pushing to GitHub...'
git branch -M main
git push -u origin main

Write-Host 'Done. Verify on GitHub that the repository has been updated.'
