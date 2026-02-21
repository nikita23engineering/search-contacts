\# Search Contacts by Name



\## Description

This project allows you to add, view, and search contacts by name using Node.js, Express, and MongoDB.  

It focuses on API routes, schema design, and query practice.



\## Features

\- Add new contact (name, phone, email)

\- View all contacts

\- Search contact by name (partial \& case-insensitive)

\- Tested using Postman



\## Technologies Used

\- Node.js

\- Express.js

\- MongoDB / Mongoose

\- Postman (for API testing)

\- Optional: Simple HTML frontend for search test



\## Installation

1\. Clone the repository

2\. Run `npm install` to install dependencies

3\. Start the server using `npx nodemon server.js`

4\. Test API routes in Postman



\## API Routes

| Method | Route | Description |

|--------|-------|-------------|

| POST   | /api/contacts | Add new contact |

| GET    | /api/contacts | View all contacts |

| GET    | /api/contacts/search?name=xyz | Search contact by name

