a(form);
const username = f.get('username').trim();
const names = f.get('names').trim();
const phone = f.get('phone').trim();
const password = f.get('password');
const users = getUsers();
if(!onlyLetters(names)) return msg.textContent='Names must contain only letters.';
if(users.find(u=>u.username===username)) return msg.textContent='Username taken.';
users.push({username,names,phone,password});
saveUsers(users);
msg.textContent='Regi// Keys in localStorage
const LS_USERS = 'ims_users';
const LS_INVENTORIES = 'ims_inventories';
const LS_CURRENT = 'ims_current';
const LS_THEME = 'ims_theme';

// Ensure admin account exists
function ensureAdmin(){
    const users = JSON.parse(localStorage.getItem(LS_USERS) || '[]');
    if(!users.find(u=>u.username==='admin')){
        users.push({ username:'admin', names:'Administrator', phone:'', password:'admin123', isAdmin:true });
        localStorage.setItem(LS_USERS, JSON.stringify(users));
    }
}
ensureAdmin();


// Utilities
function saveUsers(users){ localStorage.setItem(LS_USERS, JSON.stringify(users)); }
function saveInventories(inv){ localStorage.setItem(LS_INVENTORIES, JSON.stringify(inv)); }
function getUsers(){ return JSON.parse(localStorage.getItem(LS_USERS) || '[]'); }
function getInventories(){ return JSON.parse(localStorage.getItem(LS_INVENTORIES) || '{}'); }
function setCurrent(username){ localStorage.setItem(LS_CURRENT, username); }
function getCurrent(){ return localStorage.getItem(LS_CURRENT); }
function clearCurrent(){ localStorage.removeItem(LS_CURRENT); }


// Theme
function applyTheme(theme){ document.documentElement.setAttribute('data-theme', theme); localStorage.setItem(LS_THEME, theme); }
function toggleTheme(){ const cur = localStorage.getItem(LS_THEME) || 'light'; applyTheme(cur==='light'?'dark':'light'); }
(function(){ const t = localStorage.getItem(LS_THEME) || 'light'; applyTheme(t); })();


// Simple validation helpers
function onlyLetters(s){ return /^[A-Za-z\s]+$/.test(s); }


// Page-specific boot
document.addEventListener('DOMContentLoaded', ()=>{
    const path = location.pathname.split('/').pop();
    if(path==='register.html' || path==='') bootRegister();
    if(path==='login.html') bootLogin();
    if(path==='inventory.html') bootInventory();
    if(path==='admin.html') bootAdmin();
    // global theme toggle buttons (delegation)
    document.body.addEventListener('click', e=>{ if(e.target && e.target.id==='toggleTheme'){ toggleTheme(); } });
    document.addEventListener('keydown', e=>{ if((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==='d'){ e.preventDefault(); toggleTheme(); } });
});


// ---------- Register ----------
function bootRegister(){
    const form = document.getElementById('registerForm');
    const msg = document.getElementById('msg');
    form.addEventListener('submit', e=>{
        e.preventDefault();
        const f = new FormDatstration successful. Redirecting to login...';
        setTimeout(()=> location.href='login.html', 800);
    });
}
// ---------- Login ----------
function bootLogin(){
    const form = document.getElementById('loginForm');
    const msg = document.getElementById('msg');
    form.addEventListener('submit', e=>{
        e.preventDefault();
        const f = new FormData(form);
        const username = f.get('username').trim();
        const password = f.get('password');
        const users = getUsers();
        const user = users.find(u=>u.username===username && u.password===password);
        if(!user){ msg.textContent='Invalid credentials'; return; }
        setCurrent(user.username);
        msg.textContent='Login successful';
        if(user.isAdmin) location.href='admin.html'; else location.href='inventory.html';
    });
}
// ---------- Inventory ----------
function bootInventory(){
    const current = getCurrent();
    if(!current) return location.href='login.html';
    const users = getUsers();
    const me = users.find(u=>u.username===current);
    if(!me) return location.href='login.html';
    if(me.isAdmin) return location.href='admin.html';
    document.getElementById('welcome').textContent = `${me.names} (${me.username})`;
    document.getElementById('logout').addEventListener('click', ()=>{ clearCurrent(); location.href='login.html'; });


    const inventories = getInventories();
    if(!inventories[current]) inventories[current]=[];


    const form = document.getElementById('itemForm');
    const itemsUL = document.getElementById('items');
    const search = document.getElementById('search');
    const filterStatus = document.getElementById('filterStatus');

    function render(){
        const all = inventories[current] || [];
        const q = (search.value||'').toLowerCase();
        const status = filterStatus.value;
        const filtered = all.filter(it=>{
            if(status && it.status!==status) return false;
            if(q && !it.name.toLowerCase().includes(q)) return false;


