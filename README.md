# Learn Stack
Learn stack is a ed. tech. platform designed to practice, improve and learn. Currently it only has math operations practice module under mathematics section and a localstorage based login and logout flow. Backend apis for auth flow is implimented need to integrate with frontend new modules, sections and backend driven architecture will be added in the future updates

## Features
- Mathematics operations practice
- Result Analysis
- Unique and random Problem every time
- Score Calculation
- Practice with timer
- Custom settings like - level, timer and operations
- login and signup flows 

## Tech Stack
- react.js
- tailwindcss
- react-router
- express (added auth apis need to integrate with frontend)
- mysql (added auth apis need to integrate with frontend)

## How to run
clone the repository
```
git clone https://github.com/vaishali63-ig/Learn-Stack.git
```

open to project folder - frontend
```
cd Learn-Stack
```
Download dependencies - frontend
```
npm install
```
Run the project - frontend
```
npm run dev
```
After this you will get a localhost url in the terminal. open this localhost in the browser and enjoy the learning.

open project folder - backend 
```
cd Learn-Stack
cd server
```
download dependencies
```
npm i
```
prepare .env in server folder
```
PORT=8000

DB_PORT=
DB_HOST=
DB_USER=
DB_PASSWORD=
DB_NAME=

JWT_ACCESS_SECRET=
JWT_REFRESH_SECRET=

ACCESS_TOKEN_EXPIRY=15m
REFRESH_TOKEN_EXPIRY_DAYS=7d

CLIENT_URL=http://localhost:5173/

NODE_ENV=development
```
create a local sql connection and secrets and add their values in env file and also uncomment the initDb function in server.js at line 56 to initialise tables.

run backend
```
node server.js
```
after initDb you can comment it out again and restart the server. currently it is not integrated with the frontend. it will be done in future updates

---
I started this project to make a full functional learning web application with multiple features like practice, learn and more. I will add more features in the future updates.