# Upload Full Folder to GitHub

This guide shows how to upload the complete `Roadmaps` project folder to a GitHub repository.

## 1. Open terminal in the project folder

```powershell
cd "c:\Users\upender.sharma\OneDrive - Zee Media Corporation Limited\Desktop\Demo projects\Roadmaps"
```

## 2. Initialize git if needed

Run this only if the folder is not already a git repository:

```powershell
git init
git branch -M main
```

## 3. Add all files

```powershell
git add .
```

## 4. Commit the files

```powershell
git commit -m "Initial commit"
```

## 5. Connect the GitHub repository

Replace `YOUR_GITHUB_USERNAME` with your GitHub username:

```powershell
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/roadmaps_app.git
```

If the remote already exists, update it instead:

```powershell
git remote set-url origin https://github.com/YOUR_GITHUB_USERNAME/roadmaps_app.git
```

## 6. Push the full folder to GitHub

```powershell
git push -u origin main
```

## Example for this project

```powershell
git remote set-url origin https://github.com/Upeen/roadmaps_app.git
git add .
git commit -m "Update project files"
git push -u origin main
```

## Useful check commands

Check current remote:

```powershell
git remote -v
```

Check changed files:

```powershell
git status
```

Check current branch:

```powershell
git branch --show-current
```

## Notes

- `git add .` uploads the full folder except files ignored by `.gitignore`
- `node_modules` should usually not be pushed to GitHub
- If GitHub asks for login, complete authentication in the browser or terminal prompt
