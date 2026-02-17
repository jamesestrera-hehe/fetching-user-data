const usersContainer = document.getElementById('users');
const errorContainer = document.getElementById('error');

async function fetchUsers() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const users = await response.json();

        usersContainer.innerHTML = users.map(user => `
            <div class="user-card">
                <p><strong>Name:</strong> ${user.name}</p>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>City:</strong> ${user.address.city}</p>
            </div>
        `).join('');

    } catch (error) {e
        errorContainer.textContent = `Failed to fetch users: ${error.message}`;
    }
}

fetchUsers();
