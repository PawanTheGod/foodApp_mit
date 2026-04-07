# NutriGuide AI — Cloud Run Deployment Script
# Run this in PowerShell after logging in: gcloud auth login

$ProjectID = Read-Host "Enter your Google Cloud Project ID"

Write-Host "🚀 Initializing Deployment for Project: $ProjectID" -ForegroundColor Cyan

# Set Project
gcloud config set project $ProjectID

# Deploy to Cloud Run
# Using source-based deployment (Google Cloud Build will handle the Docker build)
gcloud run deploy nutriguide-ai `
  --source . `
  --region asia-south1 `
  --allow-unauthenticated `
  --memory 512Mi `
  --cpu 1 `
  --min-instances 0 `
  --max-instances 5

Write-Host "✅ Deployment Complete!" -ForegroundColor Green
