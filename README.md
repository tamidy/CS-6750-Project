# Resume-powered matches

React + Vite prototype of four screens: Resume-powered matches, Before you apply,
Your application (single page) and Saved applications.

    npm install
    npm run dev

Flow: tap the Google card → Continue to application → answer the two role
questions and confirm → Submit. "Save & exit" and "Save and finish later" go to
Saved applications, where progress reflects your answers and "Resume application"
returns you to the form.

Screen sources are in `src/screens`, shared pieces in `src/components`, and the
progress logic in `src/progress.js`. Colors live in the `:root` variables in
`src/styles.css`.
