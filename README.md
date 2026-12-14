
# Femmora – E-Commerce Website

## About the Project

Femmora is a full-stack e-commerce web application developed to provide an online shopping experience. It includes a React-based frontend and a Node.js backend. The application uses MongoDB to manage data and provides API communication between the frontend and backend.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- React Bootstrap
- Axios
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```text
femmora/
│
├── e-commerce platform/   # Frontend application
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── server/                # Backend application
│   ├── Config/
│   ├── Controllers/
│   ├── Models/
│   ├── Router/
│   ├── server.js
│   └── package.json
│
└── .gitignore
```

## Features

- React-based user interface.
- Product display and browsing.
- Frontend and backend communication using Axios.
- REST API development using Node.js and Express.js.
- MongoDB database integration.
- Organized backend using routes, controllers, and models.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/anaghaas-us/femmora---ecommerce-.git
```

### 2. Open the Project Folder

```bash
cd femmora---ecommerce-
```

### 3. Setup the Frontend

```bash
cd "e-commerce platform"
npm install
```

Start the frontend using:

```bash
npm run dev
```

### 4. Setup the Backend

Open another terminal and navigate to the backend:

```bash
cd server
npm install
```

Check the `scripts` section in `server/package.json` to find the correct command to start the backend.

### 5. Database Configuration

Configure your MongoDB connection details in the backend configuration.

Keep private credentials in a `.env` file and do not upload that file to GitHub.

## Future Improvements

- Add user authentication and authorization.
- Improve product search and filtering.
- Add shopping cart functionality.
- Integrate online payment.
- Improve responsive design.

## Author

**Anagha A S**

GitHub: [anaghaas-us](https://github.com/anaghaas-us)

