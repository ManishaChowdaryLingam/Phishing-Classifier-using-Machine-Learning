// Function to check the URL and show the div
async function checkUrlAndShowDiv() {
    const currentUrl = window.location.href;

    // Call the API regardless of the URL
    const apiUrl = `https://wqykpnhdmb.execute-api.us-east-2.amazonaws.com/predict/{feature}?features=${encodeURIComponent(currentUrl)}`;

    console.log('Fetching data from:', apiUrl); // Log the API URL

    try {
        const response = await fetch(apiUrl, {
            method: 'GET',
            headers: {
                'accept': 'application/json'
            }
        });
        const data = await response.json();

        console.log(data)

        // Get the message from the API response
        const message = data[1]; // Assuming the API returns an array as described

        // Create a div element
        const div = document.createElement('div');
        div.id = 'custom-extension-div';
        div.innerText = message; // Use the message from the API response
        
        // Set styles for the div to ensure it is on top
        div.style.position = 'fixed';
        div.style.top = '10px';
        div.style.right = '10px';
        div.style.backgroundColor = 'rgba(255, 255, 0, 0.9)'; // Semi-transparent yellow
        div.style.padding = '10px';
        div.style.border = '2px solid black';
        div.style.borderRadius = '5px';
        div.style.zIndex = '9999'; // High z-index to ensure it appears on top
        div.style.fontSize = '16px';
        div.style.fontWeight = 'bold';
        div.style.boxShadow = '0 0 10px rgba(0, 0, 0, 0.5)'; // Shadow for better visibility
        div.style.pointerEvents = 'auto'; // Ensure it's clickable if needed

        // Append the div to the body
        document.body.appendChild(div);
    } catch (error) {
        console.error('Error fetching data from API:', error);
    }
}

// Execute the function
checkUrlAndShowDiv();
