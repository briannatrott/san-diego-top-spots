$(document).ready(function () {
   $.getJSON('data.json', function(spots) { 
    spots.forEach(function(spot) {
        $('#spots').append('<tr><td>' + spot.name + '</td><td>' + spot.description + '</td><td><a href="https://www.google.com/maps?q=' + spot.location + '" target="_blank">Open in Google Maps</a></td></tr>');   
    });
});
});