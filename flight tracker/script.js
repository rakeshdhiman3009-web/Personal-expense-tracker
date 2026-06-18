//!APIs
const API_KEY = "25e977433e9c6b6073675620accac7c7"
const API_URL = "https://api.aviationstack.com/v1/flights";



//!DOM elements
const tabFlightNumber = document.getElementById("tabflightnumber")
const tabRoute = document.getElementById("tabroute")
const flightNumberSearch = document.getElementById("flightnumbersearch")
const flight_iata = document.getElementById("flight_iata")
const searchflightbtn = document.getElementById("searchflightbtn")
const routesearch = document.getElementById("routesearch")
const dep_iata = document.getElementById("dep_iata")
const arr_iata = document.getElementById("arr_iata")
const searchroutebtn = document.getElementById("searchroutebtn")
const ResultContainer = document.getElementById("Results")
const loader = document.getElementById("loader")
const message = document.getElementById("message")
const statusFilter = document.getElementById("status-filter")
const filterSection = document.getElementById("filter-section")
let resultContainer = document.getElementById("result-container");
const customModal = document.getElementById("custom-modal");
const modalMessage = document.getElementById("modal-message");
const modalCloseBtn = document.getElementById("modal-close-btn");



//! Helper function to manage active styling state classes on the tracking switcher tabs
function setActiveTab(activeTab, inactiveTab) {
    activeTab.classList.add("active");
    inactiveTab.classList.remove("active");
}



//! Search flight my number
tabFlightNumber.addEventListener('click',function(e){
    flightNumberSearch.style.display = "block"
    routesearch.style.display = "none"
    setActiveTab(tabFlightNumber,tabRoute)
    console.log("Numbeer Search is clicked");
    flightNumberSearch.style.animation = "modalScaleIn .4s ease";
    
})



//! Search flight my route
tabRoute.addEventListener('click',function(e){
    routesearch.style.display = "block"
    flightNumberSearch.style.display = "none"
    setActiveTab(tabRoute, tabFlightNumber)
    console.log("Route Search is clicked");
    routesearch.style.animation = "modalScaleIn .4s ease";
})



//! Flight number input
searchflightbtn.addEventListener('click',function(e){
    const FlightData = document.getElementById("flight_iata").value.trim()
    
    console.log("Number Search");
    
    if(!FlightData)
        {
            showAlertPopup("Please enter a flight IATA number")
            return
        }
        fetchFlights({flight_iata: FlightData}) 
})



//! Route input
searchroutebtn.addEventListener("click", () => {
    const departure = dep_iata.value.trim();
    const arrival = arr_iata.value.trim();

        console.log("Route Search");


    if(!departure || !arrival)
    {
        showAlertPopup("Please enter both airports");
        return;
    }

    fetchFlights({dep_iata: departure, arr_iata: arrival});
});



// ! Global variable to preserve active flight items array for instant responsive client-side filtering
let allFetchedFlights = [];



//! API calling
async function fetchFlights(params) {
   loader.classList.remove("hidden")
   message.style.display = "none"

   const queryParams = new URLSearchParams({
    access_key: API_KEY, ...params
   })

   try {
    const response = await fetch(`${API_URL}?${queryParams}`);

    if(!response.ok)
    {
        throw new Error(`HTTP network response configuration error! Status code: ${response.status}`);
    }

    const result = await response.json()

    if (result.data && result.data.length > 0) {
            allFetchedFlights = result.data;
            renderFlights(allFetchedFlights);
        } else {
            allFetchedFlights = [];
            showFeedbackMessage("No matching structural flight results found matching your parameters.");
        }

        console.log(result.data);
        
    
   } catch (error) {
        console.error("Critical failure during flight parsing data operations:", error);
        showFeedbackMessage("Failed to connect to the tracking network system. Please verify details and retry.");
   }

   finally{
    loader.classList.add("hidden")
   }
}



//! Function to wrap DOM
function renderFlights(flights) {
    const resultContainer = document.getElementById("result-container");
    resultContainer.innerHTML = "";

    flights.forEach(flight => {
        const card = document.createElement("div");
        card.className = "flight-card";

        const flightNo = flight.flight?.iata || "N/A";
        const airline = flight.airline?.name || "Unknown Fleet Operator";
        const departureCode = flight.departure?.iata || "???";
        const arrivalCode = flight.arrival?.iata || "???";
        const status = flight.flight_status || "unknown";
        
        // --- DATE & TIME PARSING ---
        // Parse Departure Date and Time
        const hasDepEstimated = flight.departure?.estimated;
        const depTime = hasDepEstimated 
            ? new Date(hasDepEstimated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
            : "N/A";
        const depDate = hasDepEstimated 
            ? new Date(hasDepEstimated).toLocaleDateString([], { month: 'short', day: 'numeric' }) 
            : "";

        // Parse Arrival Date and Time
        const hasArrEstimated = flight.arrival?.estimated;
        const arrTime = hasArrEstimated 
            ? new Date(hasArrEstimated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
            : "N/A";
        const arrDate = hasArrEstimated 
            ? new Date(hasArrEstimated).toLocaleDateString([], { month: 'short', day: 'numeric' }) 
            : "";

        card.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                <div>
                    <span style="font-weight: 800; font-size: 1.2rem; color: #ffffff;">${flightNo}</span>
                    <p style="font-size: 0.85rem; color: #94a3b8; margin: 0;">${airline}</p>
                </div>
                <span class="status-badge status-${status}" style="text-transform: uppercase; font-size: 0.75rem; font-weight: 700; padding: 0.25rem 0.6rem; border-radius: 4px;">
                    ${status}
                </span>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; text-align: center;">
                <div style="flex: 1; text-align: left;">
                    <h3 style="margin: 0; font-size: 1.6rem; color: #ef4444; font-weight: 800;">${departureCode}</h3>
                    <div style="font-size: 0.85rem; color: #ffffff; font-weight: 600; margin-top: 2px;">${depTime}</div>
                    <div style="font-size: 0.75rem; color: #a1a1aa;">${depDate}</div>
                </div>
                
                <div style="color: #4b5563; flex: 1; border-bottom: 2px dashed #3f3f46; margin: 0 1rem; position: relative; bottom: 12px; text-align: center;">✈️</div>
                
                <div style="flex: 1; text-align: right;">
                    <h3 style="margin: 0; font-size: 1.6rem; color: #ef4444; font-weight: 800;">${arrivalCode}</h3>
                    <div style="font-size: 0.85rem; color: #ffffff; font-weight: 600; margin-top: 2px;">${arrTime}</div>
                    <div style="font-size: 0.75rem; color: #a1a1aa;">${arrDate}</div>
                </div>
            </div>
        `;
        resultContainer.appendChild(card);
    });
}


//! Function to display message
function showFeedbackMessage(text)
{
    message.style.display = "block"
    message.querySelector("p").innerText = text;
}


//! Function to filter results
statusFilter.addEventListener("change", (e) => {
    const selectedStatus = e.target.value;
    
    if (selectedStatus === "all") {
        renderFlights(allFetchedFlights);
    } else {
        // Aviationstack returns distinct strings including 'scheduled', 'landed', 'active' (en-route), 'cancelled', 'delayed'
        const filtered = allFetchedFlights.filter(flight => {
            let apiStatus = flight.flight_status;
            if (selectedStatus === "en-route") {
                return apiStatus === "active";
            }
            return apiStatus === selectedStatus;
        });
        renderFlights(filtered);
    }
});



//! Custom Popup Controller
function showAlertPopup(text) {
    modalMessage.innerText = text;
    customModal.classList.remove("hidden");
}

// Close modal when clicking the dismiss button
modalCloseBtn.addEventListener("click", () => {
    customModal.classList.add("hidden");
});

// Close modal if user clicks anywhere outside the card background box
customModal.addEventListener("click", (e) => {
    if (e.target === customModal) {
        customModal.classList.add("hidden");
    }
});