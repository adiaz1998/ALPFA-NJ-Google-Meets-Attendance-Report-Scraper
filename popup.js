


const trackButton = document.getElementById("trackBtn");

// Function is invoked from clicking a button
trackButton.addEventListener("click", async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });



    if (!tab?.url?.startsWith("https://meet.google.com/")) {
        alert("Error: Script cannot be executed outside of Google Meets!");
        return;
    }

    // Execute the function to retrieve all attendees 
    chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ['inject.js']
    });


});

