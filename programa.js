var map = L.map('map').setView([4.598725827944581, -74.07607455428472], 13);
 
 
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);
 
var marker = L.marker([4.598725827944581, -74.07607455428472]).addTo(map);