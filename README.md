Cover Letter Generator Using AI

A React + TypeScript application that generates personalized cover letters using GPT-based models. Upload your résumé, provide a job description, select a model, and generate a professional cover letter that can be viewed as text or downloaded as a PDF.

Features

Dynamic Cover Letter Generation – Generate tailored cover letters based on your résumé and job description.

Multiple Model Support – Choose between GPT-4, GPT-5 Mini, and GPT-3.5 Turbo.

PDF Download – Download generated cover letters as timestamped PDF files.

Text Preview – Preview the generated cover letter directly in your browser.

Error Handling – Friendly error messages for missing inputs or generation issues.

## Screenshot

Here’s a preview of the generated cover letter:

![Cover Letter Preview](./SamplePDF.jpeg)


Installation
Prerequisites

Node.js (v14 or later)

npm (v6 or later) or yarn

Steps

Clone the Repository:

git clone https://github.com/Adit0396/CoverLetterUsingAI.git
cd CoverLetterUsingAI


Create .env file (based on .env-example):

OPENAI_API_KEY="your_openai_api_key_here"
PORT=3000


Install Backend Dependencies and Start:

cd backend-express
npm install
npm run build
npm start


Install Frontend Dependencies and Start:

cd ../frontend-react
npm install
npm run dev


Open in Browser:

http://localhost:5173

Usage

Upload your résumé in PDF format.

Paste or type the job description.

Select the GPT model to use.

Click Generate Cover Letter.

View the generated letter in the browser or download as PDF.


Credit & Live Demo

This project is based on the work of krvvko
. Full credit goes to them for the original implementation of the Cover Letter Generator using React + TypeScript.

You can test the live version here: https://coverletterusingai-frontend.onrender.com/

License

This project is licensed under the MIT License – see the LICENSE
 file for details.

You are free to use, modify, and distribute this project in accordance with the MIT license.

Optional Notes / Best Practices

Make sure your OpenAI API key is kept secret and not committed to GitHub.

Use the GPT-5 Mini model to save tokens and reduce costs.

Limit prompt length and max tokens to keep API usage cheap.