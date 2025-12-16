// Initialize admin account on first load
function initializeAdmin() {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const adminExists = users.find(u => u.username === 'admin');

    if (!adminExists) {
        users.push({
            username: 'admin',
            names: 'Administrator',
            phone: '0000000000',
            password: 'admin123',
            role: 'admin'
        });
        localStorage.setItem('users', JSON.stringify(users));
    }
}

// Initialize on page load
initializeAdmin();

// Show message function
function showMessage(text, type) {
    const messageDiv = document.getElementById('message');
    if (messageDiv) {
        messageDiv.textContent = text;
        messageDiv.className = `message ${type}`;
        messageDiv.style.display = 'block';

        setTimeout(() => {
            messageDiv.style.display = 'none';
        }, 5000);
    }
}

// Load Inventory Page
function loadInventoryPage() {
    document.body.innerHTML = `
        <nav class="navbar">
            <div class="nav-content">
                <h2>Inventory Management</h2>
                <div class="nav-actions">
                    <span id="welcomeUser"></span>
                    <button id="themeToggle" class="btn btn-secondary">🌙 Dark Mode</button>
                    <button id="logoutBtn" class="btn btn-danger">Logout</button>
                </div>
            </div>
        </nav>

        <div class="container">
            <div class="inventory-header">
                <h1>My Inventory</h1>
                <button id="addItemBtn" class="btn btn-primary">+ Add New Item</button>
            </div>

            <div class="search-filter">
                <input type="text" id="searchInput" placeholder="Search items by name...">
                <select id="filterStatus">
                    <option value="all">All Status</option>
                    <option value="Available">Available</option>
                    <option value="Out of Stock">Out of Stock</option>
                    <option value="Pending">Pending</option>
                </select>
            </div>

            <div id="message" class="message"></div>

            <div id="itemModal" class="modal">
                <div class="modal-content">
                    <span class="close">&times;</span>
                    <h2 id="modalTitle">Add New Item</h2>
                    <form id="itemForm" onsubmit="return false;">
                        <input type="hidden" id="itemId">
                        <div class="form-group">
                            <label for="itemName">Item Name</label>
                            <input type="text" id="itemName" required>
                        </div>
                        <div class="form-group">
                            <label for="itemQuantity">Quantity</label>
                            <input type="number" id="itemQuantity" min="0" required>
                        </div>
                        <div class="form-group">
                            <label for="itemPrice">Price</label>
                            <input type="number" id="itemPrice" min="0" step="0.01" required>
                        </div>
                        <div class="form-group">
                            <label for="itemStatus">Status</label>
                            <select id="itemStatus" required>
                                <option value="">Select Status</option>
                                <option value="Available">Available</option>
                                <option value="Out of Stock">Out of Stock</option>
                                <option value="Pending">Pending</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Save Item</button>
                    </form>
                </div>
            </div>

            <div class="inventory-table">
                <table id="inventoryTable">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Quantity</th>
                            <th>Price</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody id="inventoryBody">
                    </tbody>
                </table>
            </div>
        </div>
    `;

    initTheme();
    displayWelcome();
    initInventoryPage();
}

// Load Admin Page
function loadAdminPage() {
    document.body.innerHTML = `
        <nav class="navbar">
            <div class="nav-content">
                <h2>Admin Dashboard</h2>
                <div class="nav-actions">
                    <span id="welcomeUser">Admin</span>
                    <button id="themeToggle" class="btn btn-secondary">🌙 Dark Mode</button>
                    <button id="logoutBtn" class="btn btn-danger">Logout</button>
                </div>
            </div>
        </nav>

        <div class="container">
            <div class="admin-tabs">
                <button class="tab-btn active" data-tab="users">Manage Users</button>
                <button class="tab-btn" data-tab="inventory">All Inventory</button>
            </div>

            <div id="message" class="message"></div>

            <div id="usersTab" class="tab-content active">
                <div class="inventory-header">
                    <h1>Manage Users</h1>
                    <button id="addUserBtn" class="btn btn-primary">+ Add New User</button>
                </div>

                <div class="inventory-table">
                    <table>
                        <thead>
                            <tr>
                                <th>Username</th>
                                <th>Full Name</th>
                                <th>Phone</th>
                                <th>Role</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody id="usersBody">
                        </tbody>
                    </table>
                </div>
            </div>

            <div id="inventoryTab" class="tab-content">
                <h1>All Inventory Items</h1>
                
                <div class="search-filter">
                    <input type="text" id="searchInput" placeholder="Search items by name...">
                    <select id="filterUser">
                        <option value="all">All Users</option>
                    </select>
                    <select id="filterStatus">
                        <option value="all">All Status</option>
                        <option value="Available">Available</option>
                        <option value="Out of Stock">Out of Stock</option>
                        <option value="Pending">Pending</option>
                    </select>
                </div>

                <div class="inventory-table">
                    <table>
                        <thead>
                            <tr>
                                <th>Owner</th>
                                <th>Name</th>
                                <th>Quantity</th>
                                <th>Price</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody id="allInventoryBody">
                        </tbody>
                    </table>
                </div>
            </div>

            <div id="userModal" class="modal">
                <div class="modal-content">
                    <span class="close">&times;</span>
                    <h2 id="userModalTitle">Add New User</h2>
                    <form id="userForm" onsubmit="return false;">
                        <input type="hidden" id="editUsername">
                        <div class="form-group">
                            <label for="newUsername">Username</label>
                            <input type="text" id="newUsername" required>
                        </div>
                        <div class="form-group">
                            <label for="newNames">Full Name</label>
                            <input type="text" id="newNames" required>
                        </div>
                        <div class="form-group">
                            <label for="newPhone">Phone Number</label>
                            <input type="tel" id="newPhone" required>
                        </div>
                        <div class="form-group">
                            <label for="newPassword">Password</label>
                            <input type="password" id="newPassword" required>
                        </div>
                        <button type="submit" class="btn btn-primary">Save User</button>
                    </form>
                </div>
            </div>
        </div>
    `;

    initTheme();
    initAdminPage();
}

// Theme toggle functionality
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;

    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.className = savedTheme === 'dark' ? 'dark-mode' : '';
    updateThemeButton(savedTheme);

    themeToggle.addEventListener('click', toggleTheme);

    // Keyboard shortcut: Ctrl/Cmd + Shift + D
    document.addEventListener('keydown', function(e) {
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'D') {
            e.preventDefault();
            toggleTheme();
        }
    });

    // Logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            localStorage.removeItem('currentUser');
            location.reload();
        });
    }
}

function toggleTheme() {
    const currentTheme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    document.body.className = newTheme === 'dark' ? 'dark-mode' : '';
    localStorage.setItem('theme', newTheme);
    updateThemeButton(newTheme);
}

function updateThemeButton(theme) {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.textContent = theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
    }
}

// Check authentication
function checkAuth() {
    const currentUser = localStorage.getItem('currentUser');
    return currentUser;
}

// Display welcome message
function displayWelcome() {
    const welcomeUser = document.getElementById('welcomeUser');
    if (welcomeUser) {
        const currentUser = localStorage.getItem('currentUser');
        if (currentUser) {
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const user = users.find(u => u.username === currentUser);
            if (user) {
                welcomeUser.textContent = `Welcome, ${user.names}`;
            }
        }
    }
}

// Utility: Get inventory for current user
function getUserInventory(username) {
    const allInventory = JSON.parse(localStorage.getItem('inventory')) || {};
    return allInventory[username] || [];
}

// Utility: Save inventory for user
function saveUserInventory(username, items) {
    const allInventory = JSON.parse(localStorage.getItem('inventory')) || {};
    allInventory[username] = items;
    localStorage.setItem('inventory', JSON.stringify(allInventory));
}

// Generate unique ID
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Initialize Inventory Page
function initInventoryPage() {
    let currentItems = [];
    let editingItemId = null;

    loadInventory();

    function loadInventory() {
        const currentUser = localStorage.getItem('currentUser');
        currentItems = getUserInventory(currentUser);
        displayInventory(currentItems);
    }

    function displayInventory(items) {
        const tbody = document.getElementById('inventoryBody');

        if (items.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="5" class="empty-state">
                        <h3>No items found</h3>
                        <p>Click "Add New Item" to get started</p>
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = items.map(item => `
            <tr>
                <td>${item.name}</td>
                <td>${item.quantity}</td>
                <td>$${parseFloat(item.price).toFixed(2)}</td>
                <td><span class="status-badge status-${item.status.toLowerCase().replace(' ', '-')}">${item.status}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-success btn-small edit-btn" data-id="${item.id}">Edit</button>
                        <button class="btn btn-danger btn-small delete-btn" data-id="${item.id}">Delete</button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    // Add item button
    document.getElementById('addItemBtn').addEventListener('click', function() {
        document.getElementById('modalTitle').textContent = 'Add New Item';
        document.getElementById('itemForm').reset();
        document.getElementById('itemId').value = '';
        editingItemId = null;
        document.getElementById('itemModal').classList.add('show');
    });

    // Close modal
    document.querySelector('.close').addEventListener('click', function() {
        document.getElementById('itemModal').classList.remove('show');
    });

    // Click outside modal to close
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('itemModal');
        if (e.target === modal) {
            document.getElementById('itemModal').classList.remove('show');
        }
    });

    // Form submit
    document.getElementById('itemForm').addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('itemName').value.trim();
        const quantity = parseInt(document.getElementById('itemQuantity').value);
        const price = parseFloat(document.getElementById('itemPrice').value);
        const status = document.getElementById('itemStatus').value;

        if (!name.match(/^[A-Za-z\s]+$/)) {
            showMessage('Item name must contain only letters', 'error');
            return;
        }

        if (quantity < 0) {
            showMessage('Quantity must be a positive number', 'error');
            return;
        }

        if (price < 0) {
            showMessage('Price must be a positive number', 'error');
            return;
        }

        const currentUser = localStorage.getItem('currentUser');

        if (editingItemId) {
            const index = currentItems.findIndex(i => i.id === editingItemId);
            currentItems[index] = { id: editingItemId, name, quantity, price, status };
            showMessage('Item updated successfully', 'success');
        } else {
            currentItems.push({ id: generateId(), name, quantity, price, status });
            showMessage('Item added successfully', 'success');
        }

        saveUserInventory(currentUser, currentItems);
        displayInventory(currentItems);
        document.getElementById('itemModal').classList.remove('show');
    });

    // Search and filter
    document.getElementById('searchInput').addEventListener('input', filterItems);
    document.getElementById('filterStatus').addEventListener('change', filterItems);

    function filterItems() {
        const searchTerm = document.getElementById('searchInput').value.toLowerCase();
        const filterStatus = document.getElementById('filterStatus').value;

        let filtered = currentItems;

        if (searchTerm) {
            filtered = filtered.filter(item => item.name.toLowerCase().includes(searchTerm));
        }

        if (filterStatus !== 'all') {
            filtered = filtered.filter(item => item.status === filterStatus);
        }

        displayInventory(filtered);
    }

    // Event delegation for buttons
    document.getElementById('inventoryBody').addEventListener('click', function(e) {
        if (e.target.classList.contains('edit-btn')) {
            const itemId = e.target.getAttribute('data-id');
            const item = currentItems.find(i => i.id === itemId);
            if (item) {
                document.getElementById('modalTitle').textContent = 'Edit Item';
                document.getElementById('itemId').value = item.id;
                document.getElementById('itemName').value = item.name;
                document.getElementById('itemQuantity').value = item.quantity;
                document.getElementById('itemPrice').value = item.price;
                document.getElementById('itemStatus').value = item.status;
                editingItemId = itemId;
                document.getElementById('itemModal').classList.add('show');
            }
        } else if (e.target.classList.contains('delete-btn')) {
            const itemId = e.target.getAttribute('data-id');
            if (confirm('Are you sure you want to delete this item?')) {
                const currentUser = localStorage.getItem('currentUser');
                currentItems = currentItems.filter(i => i.id !== itemId);
                saveUserInventory(currentUser, currentItems);
                displayInventory(currentItems);
                showMessage('Item deleted successfully', 'success');
            }
        }
    });
}

// Initialize Admin Page
function initAdminPage() {
    let allUsers = JSON.parse(localStorage.getItem('users')) || [];
    let currentTab = 'users';
    let editingUsername = null;

    loadUsers();

    function loadUsers() {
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

    function loadAllInventory() {
        const allInventory = JSON.parse(localStorage.getItem('inventory')) || {};
        const searchTerm = document.getElementById('searchInput').value.toLowerCase();
        const filterUser = document.getElementById('filterUser').value;
        const filterStatus = document.getElementById('filterStatus').value;

        let items = [];

        for (const username in allInventory) {
            allInventory[username].forEach(item => {
                items.push({ ...item, owner: username });
            });
        }

        if (searchTerm) {
            items = items.filter(item => item.name.toLowerCase().includes(searchTerm));
        }

        if (filterUser !== 'all') {
            items = items.filter(item => item.owner === filterUser);
        }

        if (filterStatus !== 'all') {
            items = items.filter(item => item.status === filterStatus);
        }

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

    function populateUserFilter() {
        const filterUser = document.getElementById('filterUser');
        const regularUsers = allUsers.filter(u => u.role !== 'admin');

        filterUser.innerHTML = '<option value="all">All Users</option>';
        regularUsers.forEach(user => {
            filterUser.innerHTML += `<option value="${user.username}">${user.username}</option>`;
        });
    }

    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const tab = this.getAttribute('data-tab');
            currentTab = tab;

            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

            if (tab === 'users') {
                document.getElementById('usersTab').classList.add('active');
                loadUsers();
            } else if (tab === 'inventory') {
                document.getElementById('inventoryTab').classList.add('active');
                populateUserFilter();
                loadAllInventory();
            }
        });
    });

    // Add user button
    document.getElementById('addUserBtn').addEventListener('click', function() {
        document.getElementById('userModalTitle').textContent = 'Add New User';
        document.getElementById('userForm').reset();
        document.getElementById('editUsername').value = '';
        document.getElementById('newUsername').disabled = false;
        editingUsername = null;
        document.getElementById('userModal').classList.add('show');
    });

    // Close modal
    document.querySelector('#userModal .close').addEventListener('click', function() {
        document.getElementById('userModal').classList.remove('show');
    });

    // Click outside modal to close
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('userModal');
        if (e.target === modal) {
            document.getElementById('userModal').classList.remove('show');
        }
    });

    // User form submit
    document.getElementById('userForm').addEventListener('submit', function(e) {
        e.preventDefault();

        const username = document.getElementById('newUsername').value.trim();
        const names = document.getElementById('newNames').value.trim();
        const phone = document.getElementById('newPhone').value.trim();
        const password = document.getElementById('newPassword').value;

        if (!names.match(/^[A-Za-z\s]+$/)) {
            showMessage('Full name must contain only letters', 'error');
            return;
        }

        if (password.length < 6) {
            showMessage('Password must be at least 6 characters', 'error');
            return;
        }

        if (editingUsername) {
            const index = allUsers.findIndex(u => u.username === editingUsername);
            allUsers[index] = { ...allUsers[index], names, phone, password };
            showMessage('User updated successfully', 'success');
        } else {
            if (allUsers.find(u => u.username === username)) {
                showMessage('Username already exists', 'error');
                return;
            }
            allUsers.push({ username, names, phone, password, role: 'user' });
            showMessage('User added successfully', 'success');
        }

        localStorage.setItem('users', JSON.stringify(allUsers));
        loadUsers();
        document.getElementById('userModal').classList.remove('show');
    });

    // User action buttons
    document.getElementById('usersBody').addEventListener('click', function(e) {
        if (e.target.classList.contains('edit-user-btn')) {
            const username = e.target.getAttribute('data-username');
            const user = allUsers.find(u => u.username === username);
            if (user) {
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
        } else if (e.target.classList.contains('delete-user-btn')) {
            const username = e.target.getAttribute('data-username');
            if (confirm(`Are you sure you want to delete user "${username}"? This will also delete all their inventory items.`)) {
                allUsers = allUsers.filter(u => u.username !== username);
                localStorage.setItem('users', JSON.stringify(allUsers));

                const allInventory = JSON.parse(localStorage.getItem('inventory')) || {};
                delete allInventory[username];
                localStorage.setItem('inventory', JSON.stringify(allInventory));

                loadUsers();
                showMessage('User deleted successfully', 'success');
            }
        }
    });

    // Inventory search and filters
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