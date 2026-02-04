# Quire Backend

This is a server that connects to MongoDB in order to register/login as a user to create projects and tasks.

### Description

This app requires you to register a user at POST /api/users/register.

Then you must log in at POST /api/users/login.

Once you log in, you need to take the token given to you and use it to gain authorization to the rest of the features.

The following features are available:

Projects:

POST /api/projects: Create a new project

GET /api/projects: Get all projects owned by the logged-in user

GET /api/projects/:id: Get a single project (Ownership check)

PUT /api/projects/:id: Update a project (Ownership check)

DELETE /api/projects/:id: Delete a project (Ownership check)


Tasks:

POST /api/projects/:projectId/tasks: Create a task

GET /api/projects/tasks/:projectId: Get all tasks for a project

GET /api/tasks: Get all tasks owned by the logged-in user

PUT /api/tasks/:taskId: Update a task (Ownership check)

DELETE /api/tasks/:taskId: Delete a task (Ownership check)



## Getting Started

Make sure you have a .env file with the following variable:

MONGO_URI

PORT

JWT_SECRET

CLIENT_ORIGIN


### Links

Repository:

Quire Frontend: https://github.com/Ashundere/QuireFrontend



Live:

Quire Backend: https://quirebackend.onrender.com

Quire Application: https://quirefrontend.onrender.com


### Dependencies

Express.js

mongoose

dotenv

jsonwebtoken

bcrypt

### Authors

Devon Jones

Github: [@Ashundere](https://github.com/Ashundere)

## Version History

0.1
-Initial Release


## Acknowledgments

JS MDN: https://developer.mozilla.org/en-US/docs/Web/JavaScript

W3Schools: https://www.w3schools.com/

MongoDB Compass

Postman

