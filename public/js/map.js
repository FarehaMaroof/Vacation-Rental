
// const coordinate = coordinates; 


const key = mapToken ;
const map = new maplibregl.Map({
    container: 'map', // container ID
    style: `https://api.maptiler.com/maps/streets/style.json?key=${key}`, // MapTiler Streets style
    center: coordinates, // [longitude, latitude] – example: Bangalore
    zoom: 10
  });


  // Add navigation controls
map.addControl(new maplibregl.NavigationControl());

// Add marker
new maplibregl.Marker()
  .setLngLat(coordinates) // [lng, lat] array
  // .setPopup(new mapboxgl.Popup({offset:25}))
  // .setHtml(`<h6>Welcome to wanderlust,${listing.location}</h6>`
  // )
  .addTo(map);

// console.log(coordinates);



// const MAPTILER_KEY = mapToken

// maptilersdk.config.apiKey = MAPTILER_KEY;

// const map = new maptilersdk.Map({
//   container: "map",
//   style: maptilersdk.MapStyle.STREETS, // or HYBRID, OUTDOOR, etc.
//   center: [77.5946, 12.9716], // longitude, latitude (Bangalore)
//   zoom: 10,
// });