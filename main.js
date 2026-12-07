$(document).ready(function () {
  $.getJSON('data.json', function (spots) {

    function drawRows() {
      $('#spots').empty();
      spots.forEach(function (spot) {
        const distance = spot.distance ? spot.distance.toFixed(0) : 'N/A';
         $('#spots').append('<tr><td>' + spot.name + '</td><td>' + spot.description + '</td><td>' + distance + '</td><td><a href="https://www.google.com/maps?q=' + spot.location + '" target="_blank">Open in Google Maps</a></td></tr>');
      });
  }
  drawRows();
   const map = L.map('map').setView([32.7157, -117.1611], 12);
   L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);

   spots.forEach(function (spot) {
     L.marker(spot.location).addTo(map).bindTooltip('<b>' + spot.name + '</b><br>' + spot.description);
   });
   navigator.geolocation.getCurrentPosition(function (position) {
    const userLat = position.coords.latitude;
    const userLng = position.coords.longitude;

    L.marker([userLat, userLng]).addTo(map).bindTooltip('You are here');

    spots.forEach(function (spot) {
      spot.distance = map.distance([userLat, userLng], spot.location) / 1609.34; 
    });
    
    drawRows();
   });

  let ascending = true;

  $('#sort-name').click(function () {
    spots.sort(function (a, b) {
      if (ascending) {
        return a.name.localeCompare(b.name);
      } else {
        return b.name.localeCompare(a.name);
      }
    });
    ascending = !ascending;
    drawRows();
  });
});
});