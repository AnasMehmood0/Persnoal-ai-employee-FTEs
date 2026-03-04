#!/bin/bash
# Deploy Website to GitHub Pages
# This script helps you deploy the landing page to GitHub Pages

echo "============================================================"
echo "AI Employee Website - GitHub Pages Deployment"
echo "============================================================"
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install git first."
    exit 1
fi

echo "✅ Git found"
echo ""

# Navigate to website folder
cd "$(dirname "$0")"

echo "📁 Working directory: $(pwd)"
echo ""

# Check if all files exist
echo "🔍 Checking files..."
files=("index.html" "demo.html" "style.css" "script.js" "README.md")
all_exist=true

for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        echo "  ✅ $file"
    else
        echo "  ❌ $file (MISSING)"
        all_exist=false
    fi
done

if [ "$all_exist" = false ]; then
    echo ""
    echo "❌ Some files are missing! Cannot deploy."
    exit 1
fi

echo ""
echo "✅ All files present"
echo ""

# Git configuration
echo "🔧 Configuring Git..."
git config --global user.name "Anas Mehmood" 2>/dev/null
git config --global user.email "your-email@example.com" 2>/dev/null

echo ""
echo "📤 Deploying to GitHub Pages..."
echo ""

# Create gh-pages branch if it doesn't exist
if ! git show-ref --verify --quiet refs/heads/gh-pages; then
    echo "Creating gh-pages branch..."
    git checkout -b gh-pages
else
    echo "Switching to gh-pages branch..."
    git checkout gh-pages
fi

echo ""

# Copy website files to root of gh-pages branch
echo "📋 Copying website files..."
cp index.html ../
cp demo.html ../
cp style.css ../
cp script.js ../

echo ""
echo "💾 Committing changes..."

git add index.html demo.html style.css script.js README.md
git commit -m "Deploy website to GitHub Pages"

echo ""
echo "🚀 Pushing to GitHub..."

git push origin gh-pages

echo ""
echo "✅ Deployment complete!"
echo ""
echo "============================================================"
echo "Your website is now live!"
echo "============================================================"
echo ""
echo "🌐 URL: https://anasmehmood0.github.io/Persnoal-ai-employee-FTEs/"
echo ""
echo "⏱️  Note: It may take 1-2 minutes for GitHub to build your site."
echo ""
echo "Next steps:"
echo "1. Visit the URL above in 1-2 minutes"
echo "2. Record your demo video"
echo "3. Update index.html with YouTube embed"
echo "4. Redeploy with: ./deploy-website.sh"
echo ""
echo "============================================================"

# Clean up temporary files
cd ..
rm -f index.html demo.html style.css script.js
