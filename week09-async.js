//Why await is need:
/* Any time a request is made over the network using fetch(), the computer sends the request over the internet whic takes time. So await pauses the execution of the async function until the data requested is back.*/


async function fetchData(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Fetch failed:", error.message);
        return null;
    }
}

function formatResult(data) {
    if (data === null) {
        return "The data could not be loaded.";
    }
    
    return `Current exchange rate for USD to GHS: ${data.rates?.GHS || 'N/A'} (Base: ${data.base_code || 'USD'})`;
}

async function main() {
    console.log("Loading...");
    
    const apiUrl = "https://open.er-api.com/v6/latest/USD";
    
    const rawData = await fetchData(apiUrl);
    const resultMessage = formatResult(rawData);
    
    console.log(resultMessage);
}

main();