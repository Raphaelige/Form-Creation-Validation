async function fetchUserData() {
    const apiUrl = 'https://jsonplaceholder.typicode.com/users';
    const dataContainer = document.getElementById('api-data');

    try {
        // Fetch data
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const users = await response.json();

        // Clear "Loading..." message
        dataContainer.innerHTML = '';

        // Create a list element
        const userList = document.createElement('ul');

        // Loop through users and create list items
        users.forEach(user => {
            const listItem = document.createElement('li');
            listItem.textContent = user.name;
            userList.appendChild(listItem);
        });

        // Add the list to the page
        dataContainer.appendChild(userList);

    } catch (error) {
        dataContainer.innerHTML = 'Failed to load user data.';
        console.error(error);
    }
}

// Run the function when page loads
document.addEventListener('DOMContentLoaded', fetchUserData);