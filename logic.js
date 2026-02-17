const usersContainer = document.getElementById('users');
const errorContainer = document.getElementById('error');

// Async function to fetch users
async function fetchUsers() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        // Check if response is ok
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const users = await response.json();

        // Display users
        usersContainer.innerHTML = users.map(user => `
            <div class="user-card">
                <p><strong>Name:</strong> ${user.name}</p>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>City:</strong> ${user.address.city}</p>
            </div>
        `).join('');

    } catch (error) {
        // Display error message
        errorContainer.textContent = `Failed to fetch users: ${error.message}`;
    }
}

// Call the function to fetch users when page loads
fetchUsers();
