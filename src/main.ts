import { Event } from './models/Event.js';
import { Registration } from './models/Registration.js';
import { User } from './models/User.js';

// ---------------------- DATABASE ----------------------
let events: Event[] = [];
let registrations: Registration[] = [];
let users: User[] = [];

// Admin credentials
const ADMIN_EMAIL = 'ngaska.cedric@school.com';
const ADMIN_PASSWORD = 'password123';

// ---------------------- LOCAL STORAGE ----------------------
function saveUsers() { localStorage.setItem('users', JSON.stringify(users)); }
function loadUsers() { const data = localStorage.getItem('users'); users = data ? JSON.parse(data) : []; }

function saveEvents() { localStorage.setItem('events', JSON.stringify(events)); }
function loadEvents() { 
    const data = localStorage.getItem('events');
    events = data ? JSON.parse(data).map((e: any) => new Event(e.id, e.title, e.description, new Date(e.date), e.location, e.category, e.capacity)) : [];
}

function saveRegistrations() { localStorage.setItem('registrations', JSON.stringify(registrations)); }
function loadRegistrations() { const data = localStorage.getItem('registrations'); registrations = data ? JSON.parse(data) : []; }

// ---------------------- UI HELPERS ----------------------
function showMessage(message: string, type: 'success' | 'error' = 'success') {
    const msg = document.getElementById('messageBox');
    if(msg){
        msg.innerText = message;
        msg.className = type;
        setTimeout(() => { msg.innerText = ''; msg.className = ''; }, 3000);
    }
}

// ---------------------- AUTH ----------------------
function isAdminLoggedIn(): boolean { return localStorage.getItem('isAdminLoggedIn') === 'true'; }
function isUserLoggedIn(): boolean { return localStorage.getItem('userLoggedInEmail') !== null; }
function getUserEmail(): string | null { return localStorage.getItem('userLoggedInEmail'); }
function adminLogout() { localStorage.removeItem('isAdminLoggedIn'); window.location.href = 'admin-login.html'; }
function userLogout() { localStorage.removeItem('userLoggedInEmail'); window.location.href = 'user-login.html'; }

// ---------------------- ADMIN LOGIN ----------------------
function setupAdminLoginPage() {
    const form = document.getElementById('loginForm') as HTMLFormElement;
    if(!form) return;

    form.addEventListener('submit', e => {
        e.preventDefault();
        const email = (document.getElementById('email') as HTMLInputElement).value;
        const password = (document.getElementById('password') as HTMLInputElement).value;

        if(email === ADMIN_EMAIL && password === ADMIN_PASSWORD){
            localStorage.setItem('isAdminLoggedIn', 'true');
            window.location.href = 'admin-dashboard.html';
        } else {
            showMessage('Invalid admin credentials', 'error');
        }
    });
}

// ---------------------- USER LOGIN & REGISTER ----------------------
function setupUserLoginPage() {
    const loginForm = document.getElementById('loginForm') as HTMLFormElement | null;
    const regForm = document.getElementById('registerForm') as HTMLFormElement | null;

    // LOGIN
    if(loginForm){
        loginForm.addEventListener('submit', e => {
            e.preventDefault();
            const email = (document.getElementById('loginEmail') as HTMLInputElement).value.trim();
            const password = (document.getElementById('loginPassword') as HTMLInputElement).value.trim();

            const user = users.find(u => u.email === email && u.password === password);
            if(user){
                localStorage.setItem('userLoggedInEmail', user.email);
                showMessage('Login successful ✅ Redirecting...', 'success');
                setTimeout(() => window.location.href = 'user-dashboard.html', 1000);
            } else {
                showMessage('Invalid email or password', 'error');
            }
        });
    }

    // REGISTER
    if(regForm){
        console.log("rtess");
        
        regForm.addEventListener('submit', e => {
            e.preventDefault();
            const fullName = (document.getElementById('fullName') as HTMLInputElement).value.trim();
            const email = (document.getElementById('regEmail') as HTMLInputElement).value.trim();
            const password = (document.getElementById('regPassword') as HTMLInputElement).value.trim();

            if(!fullName || !email || !password){
                showMessage('Please fill all fields', 'error');
                return;
            }

            if(users.find(u => u.email === email)){
                showMessage('User already exists', 'error');
                return;
            }

            const newUser = new User( fullName, email, password);
            console.log(newUser);
            
            users.push(newUser);
            saveUsers();

            showMessage('Registration successful ✅ Redirecting to login...', 'success');
            // regForm.reset();

            setTimeout(() => {
                window.location.href = 'user-login.html';
            }, 1500);
        });
    }
}

// ---------------------- USER DASHBOARD ----------------------
// function setupUserDashboard() {
//     if(!isUserLoggedIn()) return window.location.href = 'user-login.html';

//     const userEmail = getUserEmail()!;
//     const user = users.find(u => u.email === userEmail);
//     const userInfo = document.getElementById('userInfo');
//     if(userInfo && user) userInfo.innerText = `Welcome, ${user.fullName}`;

//     const myEventsList = document.getElementById('myEventsList');
//     if(!myEventsList) return;

//     const myRegs = registrations.filter(r => r.userEmail === userEmail);
//     myEventsList.innerHTML = '';
//     if(myRegs.length === 0){
//         myEventsList.innerHTML = '<p>You have no registrations yet.</p>';
//         return;
//     }

//     myRegs.forEach(reg => {
//         const ev = events.find(e => e.id === reg.eventId);
//         if(ev){
//             const div = document.createElement('div');
//             div.className = 'ngaska-event-card-public';
//             div.innerHTML = `
//                 <h3>${ev.title}</h3>
//                 <p><strong>Date:</strong> ${ev.date.toDateString()}</p>
//                 <p><strong>Location:</strong> ${ev.location}</p>
//                 <button data-id="${ev.id}" class="view-details-btn">View Details</button>
//                 <button data-id="${ev.id}" class="unregister-btn">Unregister</button>
//             `;
//             myEventsList.appendChild(div);
//         }
//     });

//     document.querySelectorAll('.unregister-btn').forEach(btn => {
//         btn.addEventListener('click', e => {
//             const id = parseInt((e.target as HTMLElement).getAttribute('data-id') || '0');
//             registrations = registrations.filter(r => !(r.eventId === id && r.userEmail === userEmail));
//             saveRegistrations();
//             showMessage('You have been unregistered from the event');
//             setupUserDashboard();
//         });
//     });

//     document.querySelectorAll('.view-details-btn').forEach(btn => {
//         btn.addEventListener('click', e => {
//             const id = (e.target as HTMLElement).getAttribute('data-id');
//             window.location.href = `event-detail.html?id=${id}`;
//         });
//     });

//     const logoutBtn = document.getElementById('logoutBtn');
//     if(logoutBtn) logoutBtn.addEventListener('click', userLogout);
// }
function setupUserDashboard() {
    if(!isUserLoggedIn()) return window.location.href = 'user-login.html';

    const userEmail = getUserEmail()!;
    const user = users.find(u => u.email === userEmail);
    const userInfo = document.getElementById('userInfo');
    if(userInfo && user) userInfo.innerText = `Welcome, ${user.fullName}`;

    const myEventsList = document.getElementById('myEventsList');
    if(!myEventsList) return;

    myEventsList.innerHTML = '';

    // --- Afficher tous les événements disponibles ---
    events.forEach(ev => {
        const isRegistered = registrations.some(r => r.eventId === ev.id && r.userEmail === userEmail);
        const div = document.createElement('div');
        div.className = 'ngaska-event-card-public';
        div.innerHTML = `
            <h3>${ev.title}</h3>
            <p><strong>Date:</strong> ${ev.date.toDateString()}</p>
            <p><strong>Location:</strong> ${ev.location}</p>
            <p><strong>Category:</strong> ${ev.category}</p>
            <p><strong>Capacity:</strong> ${ev.capacity}</p>
            <p><strong>Registered:</strong> ${registrations.filter(r => r.eventId === ev.id).length}</p>
            <button data-id="${ev.id}" class="view-details-btn">View Details</button>
            ${isRegistered 
                ? `<button data-id="${ev.id}" class="unregister-btn">Unregister</button>` 
                :` <button data-id="${ev.id}" class="register-btn">Register</button>`}
        `;
        myEventsList.appendChild(div);
    });

    // --- Boutons d'inscription ---
    document.querySelectorAll('.register-btn').forEach(btn => {
        btn.addEventListener('click', e => {
            const id = parseInt((e.target as HTMLElement).getAttribute('data-id') || '0');
            registrations.push(new Registration(id, userEmail));
            saveRegistrations();
            showMessage('You are registered ✅');
            setupUserDashboard(); // refresh
        });
    });

    // --- Boutons de désinscription ---
    document.querySelectorAll('.unregister-btn').forEach(btn => {
        btn.addEventListener('click', e => {
            const id = parseInt((e.target as HTMLElement).getAttribute('data-id') || '0');
            registrations = registrations.filter(r => !(r.eventId === id && r.userEmail === userEmail));
            saveRegistrations();
            showMessage('You have been unregistered from the event');
            setupUserDashboard();
        });
    });

    // --- Boutons de détails ---
    document.querySelectorAll('.view-details-btn').forEach(btn => {
        btn.addEventListener('click', e => {
            const id = (e.target as HTMLElement).getAttribute('data-id');
            window.location.href = `event-detail.html?id=${id}`;
        });
    });

    const logoutBtn = document.getElementById('logoutBtn');
    if(logoutBtn) logoutBtn.addEventListener('click', userLogout);
}
// ---------------------- ADMIN DASHBOARD ----------------------
function setupAdminDashboard() {
    if(!isAdminLoggedIn()) return window.location.href = 'admin-login.html';
    const logoutBtn = document.getElementById('logoutBtn');
    if(logoutBtn) logoutBtn.addEventListener('click', adminLogout);

    const form = document.getElementById('createEventForm') as HTMLFormElement;
    const list = document.getElementById('eventsListContainer');

    function renderList(){
        if(!list) return;
        list.innerHTML = '';
        events.forEach(ev => {
            const div = document.createElement('div');
            div.innerHTML = `
                <h3>${ev.title}</h3>
                <button data-id="${ev.id}" class="view-btn">View Details</button>
                <button data-id="${ev.id}" class="edit-btn">Edit</button>
                <button data-id="${ev.id}" class="delete-btn">Delete</button>
            `;
            list.appendChild(div);

            div.querySelector('.delete-btn')?.addEventListener('click', () => {
                events = events.filter(e => e.id !== ev.id);
                saveEvents();
                renderList();
                showMessage('Event deleted');
            });

            div.querySelector('.view-btn')?.addEventListener('click', () => {
                window.location.href = `event-detail.html?id=${ev.id}`;
            });

            div.querySelector('.edit-btn')?.addEventListener('click', () => {
                window.location.href = `edit-event.html?id=${ev.id}`;
            });
        });
    }

    form?.addEventListener('submit', e => {
        e.preventDefault();
        const title = (document.getElementById('title') as HTMLInputElement).value;
        const desc = (document.getElementById('description') as HTMLTextAreaElement).value;
        const date = new Date((document.getElementById('date') as HTMLInputElement).value);
        const loc = (document.getElementById('location') as HTMLInputElement).value;
        const cat = (document.getElementById('category') as HTMLSelectElement).value;
        const cap = parseInt((document.getElementById('capacity') as HTMLInputElement).value);

        events.push(new Event(Date.now(), title, desc, date, loc, cat, cap));
        saveEvents();
        form.reset();
        renderList();
        showMessage('Event created');
    });

    renderList();
}

// ---------------------- EVENT DETAIL ----------------------
function setupEventDetailPage() {
    const params = new URLSearchParams(window.location.search);
    const eventId = parseInt(params.get('id') || '0');
    const event = events.find(e => e.id === eventId);
    const container = document.getElementById('eventDetailContainer');
    const regSection = document.getElementById('registrationSection');
    const logoutBtn = document.getElementById('logoutBtn');

    if(logoutBtn) logoutBtn.addEventListener('click', userLogout);
    if(!event || !container || !regSection) return;

    container.innerHTML = `
        <h2>${event.title}</h2>
        <p>${event.description}</p>
        <ul>
            <li><strong>Date:</strong> ${event.date.toDateString()}</li>
            <li><strong>Location:</strong> ${event.location}</li>
            <li><strong>Category:</strong> ${event.category}</li>
            <li><strong>Capacity:</strong> ${event.capacity}</li>
            <li><strong>Registered:</strong> ${registrations.filter(r => r.eventId === event.id).length}</li>
        </ul>
    `;

    if(!isUserLoggedIn()){
        regSection.innerHTML = `<p>Please <a href="src/pages/user-login.html">login</a> to register for this event.</p>`;
        return;
    }

    const userEmail = getUserEmail()!;
    const alreadyRegistered = registrations.some(r => r.eventId === event.id && r.userEmail === userEmail);

    if(alreadyRegistered){
        regSection.innerHTML = `<button id="unregBtn" class="btn btn-danger">Cancel Registration</button>`;
        document.getElementById('unregBtn')?.addEventListener('click', () => {
            registrations = registrations.filter(r => !(r.eventId === event.id && r.userEmail === userEmail));
            saveRegistrations();
            showMessage('Registration cancelled');
            setupEventDetailPage();
        });
    } else
         {
        regSection.innerHTML = `
            <form id="registrationForm">
                <label>Your Name</label>
                <input type="text" id="userName" value="${users.find(u => u.email === userEmail)?.fullName || ''}" required>
                <label>Your Email</label>
                <input type="email" id="userEmail" value="${userEmail}" required>
                <button type="submit">Register Now</button>
            </form>
        `;

        document.getElementById('registrationForm')?.addEventListener('submit', e => {
            e.preventDefault();
            registrations.push(new Registration(event.id, userEmail));
            saveRegistrations();
            showMessage('You are registered ✅');
            setupEventDetailPage();
        });
    }
}

function setupHomePage() {
    console.log("sbfbdbg");
    
    const eventsGrid = document.getElementById('eventsGrid');
    if (!eventsGrid) return;

    // Vider le conteneur
    eventsGrid.innerHTML = '';

    // Filtrer les événements futurs uniquement
    const now = new Date();
    const upcomingEvents = events.filter(ev => ev.date >= now);

    if (upcomingEvents.length === 0) {
        eventsGrid.innerHTML = '<p>No upcoming events.</p>';
        return;
    }

    // Créer les cartes d'événements
    upcomingEvents.forEach(ev => {
        const div = document.createElement('div');
        div.className = 'ngaska-event-card-public';
        div.innerHTML = `
            <h3>${ev.title}</h3>
            <p><strong>Date:</strong> ${ev.date.toDateString()}</p>
            <p><strong>Location:</strong> ${ev.location}</p>
            <p><strong>Category:</strong> ${ev.category}</p>
        `;
        eventsGrid.appendChild(div);
    });
}

// Appeler cette fonction depuis init() si c'est la page d'accueil
if (window.location.pathname.includes('index.html')) {
    setupHomePage();
}
// Ajouter ce code dans setupEventDetailPage() après avoir récupéré logoutBtn
const backBtn = document.getElementById('backBtn'); // suppose que ton bouton a id="backBtn"
if(backBtn) {
    backBtn.addEventListener('click', () => {
        if(isUserLoggedIn()){
            window.location.href = 'user-dashboard.html';
        } else if(isAdminLoggedIn()){
            window.location.href = 'admin-dashboard.html';
        } else {
            window.location.href = 'index.html'; // fallback
        }
    });
}
// ---------------------- INIT ----------------------
function init(){
    loadUsers(); loadEvents(); loadRegistrations();
    // setupHomePage();
    const path = window.location.pathname;

    if(path.includes('user-dashboard')) setupUserDashboard();
    else if(path.includes('event-detail')) setupEventDetailPage();
    else if(path.includes('admin-dashboard')) setupAdminDashboard();
    else if(path.includes('user-login') || path.includes('register')) setupUserLoginPage();
    else if(path.includes('admin-login')) setupAdminLoginPage();
}

document.addEventListener('DOMContentLoaded', init);