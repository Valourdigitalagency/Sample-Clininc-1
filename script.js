const appointmentForm = document.querySelector("#appointmentForm");
const formStatus = document.querySelector("#formStatus");
const dateInput = appointmentForm?.querySelector('input[type="date"]');

if (dateInput) {
  dateInput.min = new Date().toISOString().slice(0, 10);
}

appointmentForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(appointmentForm);
  const name = String(formData.get("name") || "").trim().split(" ")[0] || "there";

  formStatus.textContent = `Thanks, ${name}. The clinic team will call you shortly to confirm the appointment.`;
  appointmentForm.reset();
});

const clinicMap = document.querySelector("#clinicMap");
const currentLocationButton = document.querySelector("#useCurrentLocation");
const openMapLink = document.querySelector("#openMapLink");
const mapLabel = document.querySelector("#mapLabel");
const mapTitle = document.querySelector("#mapTitle");
const mapNote = document.querySelector("#mapNote");

function getGoogleMapUrl(latitude, longitude) {
  return `https://www.google.com/maps?q=${latitude},${longitude}&z=17&output=embed`;
}

currentLocationButton?.addEventListener("click", () => {
  if (!navigator.geolocation) {
    mapNote.textContent = "Current location is not supported in this browser. Open Maps to search manually.";
    return;
  }

  currentLocationButton.disabled = true;
  currentLocationButton.textContent = "Finding Location";
  mapNote.textContent = "Please allow location access to show your current position on the map.";

  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      const latitude = coords.latitude;
      const longitude = coords.longitude;
      const latitudeText = latitude.toFixed(6);
      const longitudeText = longitude.toFixed(6);

      clinicMap.src = getGoogleMapUrl(latitudeText, longitudeText);
      openMapLink.href = `https://www.google.com/maps/search/?api=1&query=${latitudeText},${longitudeText}`;
      mapLabel.textContent = "Current location";
      mapTitle.textContent = "You are here";
      mapNote.textContent = "Google Maps is centered on your device location.";
      currentLocationButton.textContent = "Location Shown";
      currentLocationButton.disabled = false;
    },
    () => {
      mapNote.textContent = "Location access was blocked. Please allow location permission or open Maps manually.";
      currentLocationButton.textContent = "Use Current Location";
      currentLocationButton.disabled = false;
    },
    {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0,
    },
  );
});
