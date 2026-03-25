

// ------------------------------------------------------------//
Blog API (Node.js + SQLite)


// ------------------------------------------------------------//
Project Description

This project is a simple Blog API built using Node.js, Express, and SQLite (better-sqlite3).
It allows users to create, read, update, delete, and search articles.

// ------------------------------------------------------------//


// ------------------------------------------------------------//
Technologies Used

- Node.js
- Express.js
- SQLite (better-sqlite3)
- Postman (for testing)
// ------------------------------------------------------------//


// ------------------------------------------------------------//
Project Structure

	blog-api/
	├── index.js          # Main server file
	├── database.js       # Database configuration
	├── blog.db           # SQLite database file
	├── package.json
	└── node_modules/

// ------------------------------------------------------------//


// ------------------------------------------------------------//
Installation & Setup

1. Clone or download the project
2. Navigate to the project folder:

	cd blog-api

3. Install dependencies:

	npm install

4. Run the server:

	node index.js

You should see:

	Connected to SQLite database
	Server running at http://localhost:3000

// ------------------------------------------------------------//



// ------------------------------------------------------------//

API Endpoints

// ----------------------------//
Create Article

- POST "/api/articles"

Body (JSON):

{
  "title": "My First Article",
  "content": "This is the content",
  "author": "Edence",
  "category": "Tech",
  "tags": "NodeJS,SQLite",
  "date": "2026-03-25"
}

// ----------------------------//
📄 Get All Articles

- GET "/api/articles"
// ----------------------------//

// ----------------------------//
Get One Article

- GET "/api/articles/:id"
// ----------------------------//

// ----------------------------//
Update Article

- PUT "/api/articles/:id"

Body (JSON):

{
  "title": "Updated Title",
  "content": "Updated content",
  "author": "Edence",
  "category": "Tech",
  "tags": "NodeJS,SQLite",
  "date": "2026-03-25"
}
// ----------------------------//

// ----------------------------//
Delete Article

- DELETE "/api/articles/:id"
// ----------------------------//

// ----------------------------//
Search Articles

- GET "/api/articles/search/:keyword"

Example:

/api/articles/search/First
// ----------------------------//

// ------------------------------------------------------------//


// ------------------------------------------------------------//
Database

- The database file is blog.db
- Data is stored persistently using SQLite
- Table used: "articles"
// ------------------------------------------------------------// 


// ------------------------------------------------------------//
Testing

- API tested using Postman
- Tested operations:
  - Create article 
  - Get all articles 
  - Update article 
  - Delete article 
  - Search articles 
  
// ------------------------------------------------------------//


// ------------------------------------------------------------//
Screenshots


- POST request working
	![POST Request] ()
- GET showing stored data
	![GET Request] ()
- UPDATE / DELETE working
	![UPDATE Request] ()
- blog.db file
// ------------------------------------------------------------//


// ------------------------------------------------------------//
Author

- Student Project – Blog API - KEYAKA EDENCE FEH JUNIOR _ L2 _ INFORMATIQUE _ UNIVERSITY OF YAOUNDE 1

