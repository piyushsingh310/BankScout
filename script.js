// Waits for the entire HTML document to be loaded before running the script
document.addEventListener('DOMContentLoaded', () => {
    // Selects all buttons with the class 'view-more-btn'
    const viewMoreButtons = document.querySelectorAll('.view-more-btn');
    
    // Loops through each of the selected buttons
    viewMoreButtons.forEach(button => {
        // Adds a 'click' event listener to each button
        button.addEventListener('click', (event) => {
            // Prevents the default action of the button (e.g., submitting a form)
            event.preventDefault();
            
            // Gets the value of the 'data-bank' attribute from the clicked button
            const bankName = event.target.getAttribute('data-bank');
            
            // Logs a message to the browser's console, which is useful for debugging
            console.log(`User clicked "View More" for ${bankName}.`);
            
            // Here you would add the code to redirect to the new page.
            // For example: window.location.href = `/${bankName.toLowerCase().replace(/ /g, '-')}.html`;
        });
    });
});


