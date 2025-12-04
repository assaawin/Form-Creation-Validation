// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Form Selection
    const form = document.getElementById('registration-form');
    
    // Feedback Division Selection
    const feedbackDiv = document.getElementById('form-feedback');
    
    // Form Submission and Event Prevention
    form.addEventListener('submit', function(event) {
        // Prevent the form from submitting to the server
        event.preventDefault();
        
        // Input Retrieval and Trimming
        const username = document.getElementById('username').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();
        
        // Initialize Validation Variables
        let isValid = true;
        let messages = [];
        
        // Username Validation
        if (username.length < 3) {
            isValid = false;
            messages.push('Username must be at least 3 characters long.');
        }
        
        // Email Validation
        if (!email.includes('@') || !email.includes('.')) {
            isValid = false;
            messages.push('Please enter a valid email address.');
        }
        
        // Password Validation
        if (password.length < 8) {
            isValid = false;
            messages.push('Password must be at least 8 characters long.');
        }
        
        // Displaying Feedback
        feedbackDiv.style.display = "block";
        
        if (isValid) {
            feedbackDiv.textContent = "Registration successful!";
            feedbackDiv.style.color = "#28a745";
            feedbackDiv.style.backgroundColor = "#d4edda";
            feedbackDiv.style.border = "1px solid #c3e6cb";
            
            // Optional: Clear form fields after successful registration
            form.reset();
            
            // Optional: Hide success message after 5 seconds
            setTimeout(() => {
                feedbackDiv.style.display = "none";
            }, 5000);
        } else {
            feedbackDiv.innerHTML = messages.join('<br>');
            feedbackDiv.style.color = "#dc3545";
            feedbackDiv.style.backgroundColor = "#f8d7da";
            feedbackDiv.style.border = "1px solid #f5c6cb";
        }
    });
    
    // Optional: Add real-time validation feedback
    const usernameInput = document.getElementById('username');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    
    // Function to show inline validation
    function showInlineValidation(input, isValid, message) {
        // Remove any existing error styling
        input.style.borderColor = '';
        input.style.boxShadow = '';
        
        // Remove any existing error message
        const existingError = input.parentNode.querySelector('.inline-error');
        if (existingError) {
            existingError.remove();
        }
        
        if (!isValid && message) {
            // Add error styling
            input.style.borderColor = '#dc3545';
            input.style.boxShadow = '0 0 0 0.2rem rgba(220, 53, 69, 0.25)';
            
            // Create error message element
            const errorDiv = document.createElement('div');
            errorDiv.className = 'inline-error';
            errorDiv.textContent = message;
            errorDiv.style.color = '#dc3545';
            errorDiv.style.fontSize = '0.85rem';
            errorDiv.style.marginTop = '-15px';
            errorDiv.style.marginBottom = '15px';
            
            // Insert error message after input
            input.parentNode.insertBefore(errorDiv, input.nextSibling);
        } else if (isValid) {
            // Add success styling for valid input
            input.style.borderColor = '#28a745';
            input.style.boxShadow = '0 0 0 0.2rem rgba(40, 167, 69, 0.25)';
        }
    }
    
    // Username real-time validation
    usernameInput.addEventListener('input', function() {
        const value = this.value.trim();
        if (value.length > 0 && value.length < 3) {
            showInlineValidation(this, false, 'Username must be at least 3 characters');
        } else if (value.length >= 3) {
            showInlineValidation(this, true);
        } else {
            showInlineValidation(this, true);
        }
    });
    
    // Email real-time validation
    emailInput.addEventListener('input', function() {
        const value = this.value.trim();
        if (value.length > 0 && (!value.includes('@') || !value.includes('.'))) {
            showInlineValidation(this, false, 'Please enter a valid email address');
        } else if (value.length > 0 && value.includes('@') && value.includes('.')) {
            showInlineValidation(this, true);
        } else {
            showInlineValidation(this, true);
        }
    });
    
    // Password real-time validation
    passwordInput.addEventListener('input', function() {
        const value = this.value;
        if (value.length > 0 && value.length < 8) {
            showInlineValidation(this, false, 'Password must be at least 8 characters');
        } else if (value.length >= 8) {
            showInlineValidation(this, true);
        } else {
            showInlineValidation(this, true);
        }
    });
});