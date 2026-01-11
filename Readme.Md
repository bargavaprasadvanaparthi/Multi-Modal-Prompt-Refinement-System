# Multi-Modal Prompt Refinement System

## Overview

This project is a prototype implementation of a **Multi-Modal Prompt Refinement System**, developed as part of the internship selection task for **Dignifiedme Technologies Private Limited**.

The system accepts user inputs in multiple formats (plain text and files) and refines them into a **standardized, structured prompt** suitable for downstream AI processing.

The focus of this project is on:
- clear system design,
- explainable logic,
- and handling ambiguous or incomplete inputs gracefully.

---

## Features

- Accepts plain text input
- Accepts file uploads along with text
- Fully supports `.txt` files for content extraction
- Accepts PDF files as reference inputs with user alerts
- Generates structured prompt output
- Detects missing information
- Detects conflicting product domains

---

## Supported Input Types

### Plain Text
Users can directly enter text such as:
Build an ecommerce web application with login and payment

yaml
Copy code

### Text Files (`.txt`)
- File content is extracted from memory
- Combined with typed input
- Used directly for refinement

### PDF Files
- PDFs are accepted as reference inputs
- Automatic text extraction is skipped
- A clear alert is shown to the user explaining the limitation

---

## Output Format

The refined output contains:
- Product Intent
- Functional Requirements
- Technical Requirements
- Assumptions
- Missing Information

---

## Tech Stack

**Frontend**
- React
- HTML, CSS
- Fetch API

**Backend**
- Node.js
- Express.js
- Multer (memory-based file handling)

---

## Project Structure

project-root/
│
├── frontend/
├── backend/
│ ├── index.js
│ ├── PromptRefiner.js
│
├── samples/
│ └── Sample .txt files
│
└── README.md

yaml
Copy code

---

## How to Run

### Backend
```bash
cd backend
npm install
node index.js
Runs on:

arduino
Copy code
http://localhost:5000
Frontend
bash
Copy code
cd frontend
npm install
npm run dev
Notes
This is a scoped prototype focused on clarity and explainability.
Advanced NLP models, OCR, and full document parsing are documented as future enhancements.

yaml
Copy code
