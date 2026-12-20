// API URL to fetch random bear images from PlaceBear
const Base_URL = "https://placebear.com";

const bearImage = document.getElementById("bearImage");
const loadButton = document.getElementById("loadButton");
const statusMessage = document.getElementById("statusMessage");

// Generate a new bear image
async function fetchBearImage() {

    loadButton.disabled = true;
    statusMessage.textContent = "Loading bear image... 🐻";

    try { 

        // Create image URL
        const imageUrl = `${Base_URL}/400/300?${Date.now()}`;

        // Fetch image from API
        const response = await fetch(imageUrl);

        // Check response status
        if (!response.ok) {
            throw new Error("Failed to load bear image");
        }

        // Display image using blob
        const imagePlus = await response.blob();

        // Create image URL from blob
        const objectURL = URL.createObjectURL(imagePlus);

        // Display bear image
        bearImage.src = objectURL;
        statusMessage.textContent = "Here is your new bear! 🐾";

    } 
     catch (error) {
        console.error("Error:", error);

        statusMessage.textContent =
            "Unable to load bear image. Please try again.";
    } 
     finally {
        loadButton.disabled = false;
    }
}

// Handle image loading errors
bearImage.addEventListener("error", () => {
    statusMessage.textContent = "Image could not be displayed.";
});

// Button click event
loadButton.addEventListener("click", fetchBearImage);