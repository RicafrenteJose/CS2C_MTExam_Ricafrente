// This function is called when the "Add to Cart" button is clicked
function addToCart() {
    alert("Product added to cart!"); // Shows a popup alert to the user
}

// Optional function for future use when removing items from a cart
function removeFromCart() {
    alert("Product removed from cart!"); // Shows an alert for removal
}

/**
 * This function handles the contact form submission
 * It is triggered when the form is submitted using: onsubmit="return submitForm(event)"
 */
function submitForm(event) {
    event.preventDefault(); 
    // This line stops the form from doing its default behavior (which is to reload the page or go to another link).
    // We use this so we can handle the data manually with JavaScript.

    // Get the values typed by the user into the form inputs using their IDs

    // const is a keyword that creates a variable that cannot be reassigned later
    // It is used here because the value is not meant to change
    const name = document.getElementById("name").value.trim();     
    // This finds the input with id="name", gets the value the user typed, and removes any extra space

    const title = document.getElementById("title").value.trim();    
    // Same as above but for the title field (optional input)

    const message = document.getElementById("message").value.trim(); 
    // This gets the message from the textarea

    // Check if required fields are empty
    if (!name || !message) {
        // If name or message is empty, show an alert
        alert("Please fill in all required fields.");
        return false; // Stops the function here so it doesn't continue
    }

    // If all fields are okay, show a success message with the user's name
    alert(`Thank you, ${name}! Your message has been submitted.`);
    // This uses template literals (the `backtick quotes`) to insert the value of the name inside the message

    // Reset the form to clear all inputs after successful submission
    document.getElementById("contactForm").reset();
    // This line clears the form fields after the message is submitted

    return false; 
    // This tells the browser again not to proceed with the default form action
}
