├── /server
│   ├── /controllers         # Route handlers
│   ├── /models              # Mongoose schemas (User, Job, Application)
│   ├── /routes              # Express routes
│   ├── /middleware          # Auth, validation, error handlers
│   ├── /utils               # Token generator, email utils
│   ├── /config              # DB config, env setup
│   ├── /socket              # (Optional) Real-time setup with socket.io
│   └── server.js            # Entry point for Express app
│
├── .env
├── package.json
└── README.md





<!-- new to learn -->
npm install helmet compression express-rate-limit
helmet: Sets security-related HTTP headers

compression: Gzip compression

express-rate-limit: Prevents abuse (API spam)


<!-- required packagess -->
| **Package**     | **Purpose**                                                            |
| --------------- | ---------------------------------------------------------------------- |
| `express`       | Node.js web framework                                                  |
| `cors`          | Handle Cross-Origin Resource Sharing                                   |
| `dotenv`        | Load environment variables from `.env`                                 |
| `mongoose`      | MongoDB ODM (Object Data Modeling)                                     |
| `jsonwebtoken`  | JWT-based authentication (for OAuth or custom auth)                    |
| `bcryptjs`      | Hashing passwords                                                      |
| `cookie-parser` | Parse cookies (for sessions, tokens)                                   |
| `morgan`        | Logging HTTP requests (for dev/debugging)                              |
| `socket.io`     | Real-time updates (e.g., job post live, message alerts, notifications) |
| `zod`           | Schema validation for API request bodies                               |



<!--  -->

🔧 Folder structure (controllers, routes, models, etc.)

🧪 JWT Auth logic (register/login)

🛠 MongoDB schema for job seekers and creators