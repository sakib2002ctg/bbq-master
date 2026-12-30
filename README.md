# BBQ Master
Personal BBQ event manager: calculator, contributions, shopping list, expenses, notes. Data is saved in your browser (localStorage). Download backups regularly from Settings.

## Structure
    index.html  vite.config.js  package.json  calc.test.js
    src/main.jsx   screens and UI
    src/calc.js    money logic and default items
    src/index.css  themes and print styles

## Run locally (Node.js 20+)
    npm install
    npm run dev      # open the printed address
    npm test         # calculation tests
    npm run build

## Upload to GitHub
Create an empty repository on github.com, then:

    git init
    git add .
    git commit -m "BBQ Master"
    git branch -M main
    git remote add origin https://github.com/YOUR-NAME/bbq-master.git
    git push -u origin main

## Deploy on Vercel
Sign in to vercel.com, choose Add New > Project, import the repository, keep the Vite preset, and press Deploy.

## How money is counted
Expenses = ticked shopping items + other expenses. PDFs show Taka as "Tk" because the PDF font has no ৳ sign.

## Update notes
Each item has Automatic or Manual amount mode. Total BBQ cost = all items + other expenses. Total expenses = ticked items + other expenses.
Data uses the same storage key; a one-time copy of your old data is kept under `bbq-master-v1`.
