function initMap() {
  const location = { lat: 28.7041, lng: 77.1025 };

  const map = new google.maps.Map(document.getElementById("map"), {
    zoom: 10,
    center: location,
  });

  new google.maps.Marker({
    position: location,
    map: map,
    title: "Delhi",
  });
}