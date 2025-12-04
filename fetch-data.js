// fetch-data.js

// 1. Initialize the Async Function
async function fetchUserData() {
    // 2. Define the API URL
    const apiUrl = 'https://jsonplaceholder.typicode.com/users';
    
    // 3. Select the Data Container Element
    const dataContainer = document.getElementById('api-data');
    
    // 4. Fetch Data Using try-catch
    try {
        // Fetch data from API
        const response = await fetch(apiUrl);
        
        // Check if response is OK
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        // Convert response to JSON
        const users = await response.json();
        
        // 5. Clear the Loading Message
        dataContainer.innerHTML = '';
        
        // 6. Create and Append User List
        const userList = document.createElement('ul');
        
        users.forEach(user => {
            // Create list item for each user
            const listItem = document.createElement('li');
            
            // Set text content to user's name
            listItem.textContent = user.name;
            
            // Optional: Add user details on click (bonus feature)
            listItem.addEventListener('click', () => {
                alert(`User Details:\nName: ${user.name}\nEmail: ${user.email}\nPhone: ${user.phone}\nCompany: ${user.company.name}`);
            });
            
            // Optional: Add hover effect
            listItem.style.cursor = 'pointer';
            listItem.style.transition = 'background-color 0.3s';
            
            listItem.addEventListener('mouseenter', () => {
                listItem.style.backgroundColor = '#d4edda';
            });
            
            listItem.addEventListener('mouseleave', () => {
                listItem.style.backgroundColor = '#eee';
            });
            
            // Append list item to user list
            userList.appendChild(listItem);
        });
        
        // Append the user list to the data container
        dataContainer.appendChild(userList);
        
    } catch (error) {
        // 7. Error Handling
        console.error('Error fetching user data:', error);
        
        // Clear the loading message
        dataContainer.innerHTML = '';
        
        // Display error message
        dataContainer.textContent = 'Failed to load user data.';
        dataContainer.style.color = '#dc3545';
        dataContainer.style.fontWeight = 'bold';
        dataContainer.style.textAlign = 'center';
        dataContainer.style.padding = '20px';
        dataContainer.style.backgroundColor = '#f8d7da';
        dataContainer.style.borderRadius = '4px';
        dataContainer.style.border = '1px solid #f5c6cb';
    }
}

// 8. Invoke fetchUserData on DOMContentLoaded
document.addEventListener('DOMContentLoaded', fetchUserData);