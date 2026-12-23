# Assignment 2: Web Application Architecture with Express

## Personal Portfolio Management System

**Student:** Zhanna Kairova 
**Group:** SE-2513  
**University:** Astana IT University

---

## 1. Project Objective

The objective of this assignment is to develop a backend application using Node.js and Express.js for managing personal portfolio information.

The project demonstrates the use of MVC architecture, modular routing, controllers, models, middleware, CRUD operations, and centralized error handling.

All application functionality is tested using Postman. No frontend interface is required.

## 2. Technologies Used

- Node.js
- Express.js
- JavaScript
- Postman
- Visual Studio Code
- Git and GitHub

## 3. Project Setup

### Step 1: Initialize the Node.js Project

The project was initialized using:

```bash
npm init -y
```

### Step 2: Install Express.js

Express.js was installed using:

```bash
npm install express
```

### Step 3: Create the Project Structure

The application was organized using the MVC architecture.

```text
Assignment2/
│
├── controllers/
│   └── profileController.js
│
├── middleware/
│   └── validateProfile.js
│
├── models/
│   └── profileModel.js
│
├── routes/
│   └── profileRoutes.js
│
├── screenshots/
│
├── app.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

### Step 4: Configure the Express Server

The Express application was configured to:

- Parse incoming JSON requests using `express.json()`.
- Register profile routes under `/api/profiles`.
- Handle unknown routes with a 404 response.
- Use centralized error-handling middleware for server errors.
- Run on port 3000.

The server was started using:

```bash
node app.js
```

## 4. MVC Architecture

The project follows the Model-View-Controller (MVC) architectural pattern.

### Model — `models/profileModel.js`

The model manages profile data and implements the following methods:

- `getAllProfiles()` — retrieves all profiles.
- `getProfileById(id)` — retrieves a profile by ID.
- `createProfile(data)` — creates a new profile.
- `updateProfile(id, data)` — updates an existing profile.
- `deleteProfile(id)` — deletes a profile.

### Controller — `controllers/profileController.js`

The controller handles incoming requests, communicates with the model, and returns appropriate JSON responses and HTTP status codes.

### Routes — `routes/profileRoutes.js`

The routes define API endpoints and connect HTTP methods with controller functions.

### Middleware — `middleware/validateProfile.js`

The validation middleware checks incoming profile data before creating or updating a profile.

It verifies that all required fields are provided and that the email address has a valid format.

## 5. API Endpoints

The application provides the following CRUD operations:

| HTTP Method | Endpoint | Description | Status |
|---|---|---|---|
| GET | `/api/profiles` | Get all profiles | 200 OK |
| GET | `/api/profiles/:id` | Get a profile by ID | 200 OK |
| POST | `/api/profiles` | Create a new profile | 201 Created |
| PUT | `/api/profiles/:id` | Update a profile | 200 OK |
| DELETE | `/api/profiles/:id` | Delete a profile | 200 OK |

### Profile Data Structure

Each profile contains the following fields:

```json
{
  "id": 1,
  "name": "Zhanna",
  "email": "zhanna@gmail.com",
  "title": "Frontend Developer",
  "biography": "Second-year IT student"
}
```

## 6. Input Validation and Error Handling

The application includes validation and centralized error handling.

The following HTTP status codes are used:

- **400 Bad Request** — returned when required fields are missing or the email format is invalid.
- **404 Not Found** — returned when a requested profile or route does not exist.
- **500 Internal Server Error** — returned when an unexpected server-side error occurs.

The error-handling middleware is located in `app.js`.

## 7. Postman Testing

All API endpoints and error-handling scenarios were tested using Postman.

### Test 1: Get All Profiles

**Method:** GET  
**Endpoint:** `/api/profiles`  
**Expected result:** 200 OK

![Get All Profiles](screenshots/01-get-all-profiles.png)

### Test 2: Get Profile by ID

**Method:** GET  
**Endpoint:** `/api/profiles/1`  
**Expected result:** 200 OK

![Get Profile by ID](screenshots/02-get-profile-by-id.png)

### Test 3: Create a New Profile

**Method:** POST  
**Endpoint:** `/api/profiles`  
**Expected result:** 201 Created

![Create Profile](screenshots/03-post-create-profile.png)

### Test 4: Update an Existing Profile

**Method:** PUT  
**Endpoint:** `/api/profiles/3`  
**Expected result:** 200 OK

![Update Profile](screenshots/04-put-update-profile.png)

### Test 5: Delete a Profile

**Method:** DELETE  
**Endpoint:** `/api/profiles/3`  
**Expected result:** 200 OK

![Delete Profile](screenshots/DELETE_Profile.png)

### Test 6: Invalid Email Validation

**Method:** POST  
**Endpoint:** `/api/profiles`  
**Expected result:** 400 Bad Request

![Invalid Email](screenshots/POST_Invalid_Email_400.png)

### Test 7: Profile Not Found

**Method:** GET  
**Endpoint:** `/api/profiles/999`  
**Expected result:** 404 Not Found

![Profile Not Found](screenshots/GET_Profile_Not_Found_404.png)

### Test 8: Internal Server Error

**Method:** GET  
**Endpoint:** `/test-error`  
**Expected result:** 500 Internal Server Error

A temporary test route was used to verify the centralized error-handling middleware. It was removed after testing.

![Server Error](screenshots/08-server-error-500.png)

### Test 9: Unknown Route

**Method:** GET  
**Endpoint:** `/unknown-route`  
**Expected result:** 404 Not Found

![Unknown Route](screenshots/10-unknown-route-404.png)

### 10. Invalid JSON Format (400 Bad Request)

An invalid JSON request was sent to the server to test JSON parsing error handling.

Expected result: 400 Bad Request.

![Invalid JSON Format](screenshots/11-invalid-json-400.png)

## 8. GitHub Repository

The project source code and documentation are available on GitHub:

[Assignment 2 Express API](https://github.com/s0ulzhan/Assignment-2-Express-API)

## 9. Conclusion

In this assignment, I developed a Personal Portfolio Management System using Node.js and Express.js.

I implemented CRUD operations, organized the application using MVC architecture, created modular routes, and added middleware for input validation and centralized error handling.

I also tested all API endpoints and error scenarios using Postman and uploaded the completed project to GitHub.

This assignment helped me improve my understanding of backend development, REST API design, Express.js, and application architecture.