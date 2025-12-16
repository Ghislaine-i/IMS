// Admin page functionality
let currentTab = 'users';
let allUsers = [];
let editingUsername = null;

// Initialize admin page
document.addEventListener('DOMContentLoaded', function() {
    const currentUser = checkAuth();
    if (!currentUser) return;

    // Check if user is admin
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.username === currentUser);
    if (!user || user.role !== 'admin') {
        window.location.href = 'inventory.html';
        return;
    }

    loadUsers();
    initAdminEventListeners();
});

// Load all users
function loadUsers() {
    allUsers = JSON.parse(localStorage.getItem('users')) || [];
    displayUsers();
}

// Display users in table
function displayUsers() {
    const tbody = document.getElementById('usersBody');
    const regularUsers = allUsers.filter(u => u.role !== 'admin');

    if (regularUsers.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" class="empty-state">
                    <h3>No users found</h3>
                    <p>Click "Add New User" to create a user</p>
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = regularUsers.map(user => `
        <tr>
            <td>${user.username}</td>
            <td>${user.names}</td>
            <td>${user.phone}</td>
            <td>${user.role}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-success btn-small edit-user-btn" data-username="${user.username}">Edit</button>
                    <button class="btn btn-danger btn-small delete-user-btn" data-username="${user.username}">Delete</button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Load all inventory items
function loadAllInventory() {
    const allInventory = JSON.parse(localStorage.getItem('inventory')) || {};
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filterUser = document.getElementById('filterUser').value;
    const filterStatus = document.getElementById('filterStatus').value;

    let items = [];

    // Flatten all inventory items with owner information
    for (const username in allInventory) {
        allInventory[username].forEach(item => {
            items.push({
                ...item,
                owner: username
            });
        });
    }

    // Apply filters
    if (searchTerm) {
        items = items.filter(item =>
            item.name.toLowerCase().includes(searchTerm)
        );
    }

    if (filterUser !== 'all') {
        items = items.filter(item => item.owner === filterUser);
    }

    if (filterStatus !== 'all') {
        items = items.filter(item => item.status === filterStatus);
    }

    displayAllInventory(items);
}

// Display all inventory items
function displayAllInventory(items) {
    const tbody = document.getElementById('allInventoryBody');

    if (items.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" class="empty-state">
                    <h3>No inventory items found</h3>
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = items.map(item => `
        <tr>
            <td>${item.owner}</td>
            <td>${item.name}</td>
            <td>${item.quantity}</td>
            <td>$${parseFloat(item.price).toFixed(2)}</td>
            <td><span class="status-badge status-${item.status.toLowerCase().replace(' ', '-')}">${item.status}</span></td>
        </tr>
    `).join('');
}

// Populate user filter dropdown
function populateUserFilter() {
    const filterUser = document.getElementById('filterUser');
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const regularUsers = users.filter(u => u.role !== 'admin');

    filterUser.innerHTML = '<option value="all">All Users</option>';
    regularUsers.forEach(user => {
        filterUser.innerHTML += `<option value="${user.username}">${user.username}</option>`;
    });
}

// Initialize admin event listeners
function initAdminEventListeners() {
    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const tab = this.getAttribute('data-tab');
            switchTab(tab);
        });
    });

    // Add user button
    document.getElementById('addUserBtn').addEventListener('click', openAddUserModal);

    // Close modal
    document.querySelector('.close').addEventListener('click', closeUserModal);

    // Click outside modal to close
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('userModal');
        if (e.target === modal) {
            closeUserModal();
        }
    });

    // User form submit
    document.getElementById('userForm').addEventListener('submit', handleUserFormSubmit);

    // Event delegation for user action buttons
    document.getElementById('usersBody').addEventListener('click', function(e) {
        if (e.target.classList.contains('edit-user-btn')) {
            const username = e.target.getAttribute('data-username');
            openEditUserModal(username);
        } else if (e.target.classList.contains('delete-user-btn')) {
            const username = e.target.getAttribute('data-username');
            deleteUser(username);
        }
    });

    // Inventory tab search and filters
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', loadAllInventory);
    }

    const filterUser = document.getElementById('filterUser');
    if (filterUser) {
        filterUser.addEventListener('change', loadAllInventory);
    }

    const filterStatus = document.getElementById('filterStatus');
    if (filterStatus) {
        filterStatus.addEventListener('change', loadAllInventory);
    }
}

// Switch tabs
function switchTab(tab) {
    currentTab = tab;

    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-tab') === tab) {
            btn.classList.add('active');
        }
    });

    // Update tab content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });

    if (tab === 'users') {
        document.getElementById('usersTab').classList.add('active');
        loadUsers();
    } else if (tab === 'inventory') {
        document.getElementById('inventoryTab').classList.add('active');
        populateUserFilter();
        loadAllInventory();
    }
}

// Open add user modal
function openAddUserModal() {
    document.getElementById('userModalTitle').textContent = 'Add New User';
    document.getElementById('userForm').reset();
    document.getElementById('editUsername').value = '';
    editingUsername = null;
    document.getElementById('userModal').classList.add('show');
}

// Open edit user modal
function openEditUserModal(username) {
    const user = allUsers.find(u => u.username === username);
    if (!user) return;

    document.getElementById('userModalTitle').textContent = 'Edit User';
    document.getElementById('editUsername').value = user.username;
    document.getElementById('newUsername').value = user.username;
    document.getElementById('newUsername').disabled = true;
    document.getElementById('newNames').value = user.names;
    document.getElementById('newPhone').value = user.phone;
    document.getElementById('newPassword').value = user.password;
    editingUsername = username;
    document.getElementById('userModal').classList.add('show');
}

// Close user modal
function closeUserModal() {
    document.getElementById('userModal').classList.remove('show');
    document.getElementById('userForm').reset();
    document.getElementById('newUsername').disabled = false;
    editingUsername = null;
}

// Handle user form submit
function handleUserFormSubmit(e) {
    e.preventDefault();

    const username = document.getElementById('newUsername').value.trim();
    const names = document.getElementById('newNames').value.trim();
    const phone = document.getElementById('newPhone').value.trim();
    const password = document.getElementById('newPassword').value;

    // Validation
    if (!names.match(/^[A-Za-z\s]+$/)) {
        showMessage('Full name must contain only letters', 'error');
        return;
    }

    if (password.length < 6) {
        showMessage('Password must be at least 6 characters', 'error');
        return;
    }

    if (editingUsername) {
        // Update existing user
        const index = allUsers.findIndex(u => u.username === editingUsername);
        allUsers[index] = {
            ...allUsers[index],
            names,
            phone,
            password
        };
        showMessage('User updated successfully', 'success');
    } else {
        // Add new user
        if (allUsers.find(u => u.username === username)) {
            showMessage('Username already exists', 'error');
            return;
        }

        allUsers.push({
            username,
            names,
            phone,
            password,
            role: 'user'
        });
        showMessage('User added successfully', 'success');
    }

    localStorage.setItem('users', JSON.stringify(allUsers));
    displayUsers();
    closeUserModal();
}

// Delete user
function deleteUser(username) {
    if (!confirm(`Are you sure you want to delete user "${username}"? This will also delete all their inventory items.`)) {
        return;
    }

    // Remove user
    allUsers = allUsers.filter(u => u.username !== username);
    localStorage.setItem('users', JSON.stringify(allUsers));

    // Remove user's inventory
    const allInventory = JSON.parse(localStorage.getItem('inventory')) || {};
    delete allInventory[username];
    localStorage.setItem('inventory', JSON.stringify(allInventory));

    displayUsers();
    showMessage('User deleted successfully', 'success');
}