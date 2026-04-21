# 🚀 GitHub Deployment Guide

Follow these steps to install Git, configure your account, and push your portfolio to GitHub.

---

## 1️⃣ Install Git

### 🪟 Windows
1.  **Download**: Go to [git-scm.com](https://git-scm.com/download/win) and download the **64-bit Git for Windows Setup**.
2.  **Install**: Run the `.exe` file. When prompted, you can keep the default settings by clicking "Next" for all steps.
3.  **Verify**: Open a **new** Command Prompt or PowerShell and type:
    ```powershell
    git --version
    ```
    *If it shows `git version 2.x.x`, you're ready!*

### 🍎 macOS
1.  **Terminal**: Open the Terminal app.
2.  **Command**: Type `git --version`. If not installed, a popup will ask you to install "Command Line Developer Tools". Click **Install**.
3.  **Alternative**: Or download the installer from [git-scm.com](https://git-scm.com/download/mac).

### 🐧 Linux (Ubuntu/Debian)
```bash
sudo apt update
sudo apt install git -y
```

---

## 2️⃣ Configure Git

Open your terminal (PowerShell on Windows, Terminal on Mac/Linux) and run these commands with your info:

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

---

## 3️⃣ Initialize & Commit Locally

In the same terminal, navigate to your project folder (if not already there) and run:

```bash
# Initialize the repository
git init

# Add all files (the .gitignore I created will handle the rest)
git add .

# Create the first commit
git commit -m "Initial commit: AI Automation Portfolio"
```

---

## 4️⃣ Connect to GitHub

1.  Go to [github.com/new](https://github.com/new).
2.  **Repository Name**: `Myportfolio`
3.  **Public/Private**: Your choice (Public is best for portfolios!).
4.  **Important**: Do **NOT** check "Initialize this repository with a README" (since we already have code).
5.  Click **Create repository**.
6.  Copy the URL of your new repository (it should look like `https://github.com/YourUsername/Myportfolio.git`).

---

## 5️⃣ Push to GitHub

Go back to your terminal and finalise the push (replace `URL_YOU_COPIED` with your actual URL):

```bash
# Rename the branch to 'main'
git branch -M main

# Connect to the remote repository
git remote add origin URL_YOU_COPIED

# Push the code
git push -u origin main
```

---

### 💡 Pro Tips
- **Authentication**: When you run `git push`, you might see a popup asking you to log in. Log in with your browser or use a **GitHub Personal Access Token**.
- **Updating**: Whenever you make changes in the future, just run:
  ```bash
  git add .
  git commit -m "Describe your changes"
  git push
  ```

---

> [!SUCCESS]
> **Congratulations!** Your portfolio is now live on GitHub. You can now use services like **GitHub Pages** (Settings > Pages) to host it for free.
