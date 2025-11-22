// Function that runs when a QR code is successfully scanned
function onScanSuccess(decodedText, decodedResult) {
    // Stop the scanner immediately after the first successful scan
    html5QrcodeScanner.clear();

    // Display the result on the webpage
    document.getElementById('result').innerHTML = `
        <p style="color: green; font-weight: bold;">✅ Success! Scanned Text:</p>
        <p><b>${decodedText}</b></p>
    `;

    // Log the result to the console
    console.log(`Code matched = ${decodedText}`, decodedResult);
}

// Function to handle errors during the scan (e.g., camera permission denied)
function onScanFailure(error) {
    // console.warn(`Code scan error = ${error}`);
    // You can optionally show a friendly error message here
}

// Create an instance of the scanner, pointing it to the 'reader' div
let html5QrcodeScanner = new Html5QrcodeScanner(
    "reader", { 
        fps: 10,                 // Frames per second for scanning
        qrbox: {width: 250, height: 250} // Scanning box size
    },
    /* verbose= */ false
);

// Start the scanner logic
html5QrcodeScanner.render(onScanSuccess, onScanFailure);