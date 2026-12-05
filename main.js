$(document).ready(function () {
  $.getJSON('data.json', function (spots) {

    function drawRows() {
      $('#spots').empty();
      spots.forEach(function (spot) {
        $('#spots').append('<tr><td>' + spot.name + '</td><td>' + spot.description + '</td><td><a href="https://www.google.com/maps?q=' + spot.location + '" target="_blank">Open in Google Maps</a></td></tr>');
      });
  }
  drawRows();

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