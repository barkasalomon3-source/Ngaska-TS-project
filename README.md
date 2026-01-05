# Event Manager by Ngaska Cedric

A simple web application for creating and managing events, built with TypeScript and HTML/CSS. This project supports full user and admin account management.

---

## 1. Project Overview
Event Manager is a web application that allows users to create, manage, and register for events.  
*Functional objectives:*
- Enable users to create accounts, log in, and register for events.
- Enable administrators to create, edit, and delete events.
- Validate registrations (no duplicates, capacity limits, past dates).  
The project uses *TypeScript, **HTML, and **CSS* for the frontend.

---

## 2. Features Developed

| Feature                         | Status     |
|---------------------------------|------------|
| Event Creation                   | OK         |
| Display Full Event List          | OK         |
| Filter by Category               | Partial    |
| Event Detail Page                | OK         |
| User Registration                | OK         |
| Duplicate Check                  | OK         |
| Capacity & Available Spots       | OK         |
| (Bonus) Dark Mode / Responsive   | Partial    |

---

## 3. Project Structure 

event-app/
├── index.html              # Public list of events
├── register.html            # Form for new users to sign up
├── user-login.html          # Login page for regular users
├── admin-login.html         # Login page for administrators
├── admin-dashboard.html     # Admin area to create/delete events
├── user-dashboard.html      # User area to view their registrations
├── event-detail.html        # Page for event details and registration
├── styles/
│   └── main.css           # All styles for the project
├── src/
│   ├── models/            # TypeScript class definitions
│   │   ├── Event.ts
│   │   ├── Registration.ts
│   │   └── User.ts
│   └── main.ts            # Main application logic
├── dist/                  # Compiled JavaScript (auto-generated)
├── package.json
├── tsconfig.json
└── .gitignore 

---

## 4. Installation & Running the Project

1. *Open your terminal or command prompt.*  
2. **Navigate to the event-app folder.**  
3. *Install dependencies*:  
```bash
npm install

4. Compile TypeScript code:



npm run build

5. Start the local development server:



npm start

6. Open your browser at http://127.0.0.1:8080 if it doesn't open automatically.




---

5. How to Use

For Regular Users:

1. Register: Click "Register" on the home page to create a new account.


2. Login: Click "User Login" and enter your credentials.


3. View Events: Browse all events on the home page or use filters.


4. Register for an Event: Click "View Details & Register" on an event. You must be logged in.


5. View Your Registrations: Click your name in the header to access "My Dashboard" with your events.



For Administrators:

1. Login: Click "Admin Login".

Credentials: ngaska.cedric@school.com / password123



2. Manage Events: On the Admin Dashboard, create, view, or delete events.




---

⚠ Security Note

This is a simple educational project. Passwords are stored in plain text in the browser, which is highly insecure. For production, always use hashed passwords with a backend database.


---

## 7. Conclusion & Limitations

The application functions well in allowing users to create accounts, log in, view events, and register for them. The admin dashboard also effectively enables event creation, deletion, and overview of registrations.  

The most challenging part was implementing registration validation to prevent duplicates and enforce capacity limits. Handling the dynamic display of events and ensuring proper local storage updates was also complex.  

With more time, I would improve the user interface design, add responsive and dark mode features, implement backend integration for secure data storage, and enhance event filtering and search functionality.  

---

## 8. Author Information

*Name & Surname:* Ngaska Cedric  
*Matricule:* 2425L108 
*Email:* cedricngaska52@gmail.com


---

Final Commands to Run

npm install
npm run build
npm start

"# Ts_final_project" 
