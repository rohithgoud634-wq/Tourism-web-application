


import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
// Countries with region
const countries = [

{
name: "Andhra Pradesh",
image:
"https://images.pexels.com/photos/2796964/pexels-photo-2796964.jpeg",
about:
"Renowned for Tirupati temple and spicy cuisine. Rich in history, dance, and coastal charm.",
region: "South",
},
{
name: "Telangana",
image:
"https://www.livemint.com/lm-img/img/2024/06/02/1600x900/On-June-2--2014--Telangana-was-carved-out-as-a-sep_1717314327661_1717314371429.jpg",
about:
"Known for the Charminar, biryani, and IT growth in Hyderabad. A young state with ancient roots.",
region: "South",
},
{
name: "Karnataka",
image:
"https://images.pexels.com/photos/1583244/pexels-photo-1583244.jpeg",
about:
"Blends tech cities like Bengaluru with historical sites like Hampi. Offers coffee estates and rich heritage.",
region: "South",
},
{
name: "Tamil Nadu",
image: "https://wallpapercave.com/wp/wp9081844.jpg",
about:
"A land of Dravidian temples, classical music, and Tamil culture. Chennai and Madurai lead its urban-spiritual mix.",
region: "South",
},
{
name: "Kerala",
image:
"https://snaptoro.com/wp-content/uploads/2023/03/Beautiful-Munnar-Places-To-Visit-in-Kerala.jpg",
about:
"“God’s Own Country” with backwaters, Ayurveda, and green landscapes. A top destination for wellness and beauty.",
region: "South",
},
{
name: "Puducherry",
image:
"https://images.pexels.com/photos/7729814/pexels-photo-7729814.jpeg",
about:
"A former French colony with colonial charm, serene beaches, and Auroville.Blends Tamil culture with French architecture in a peaceful coastal setting.",
region: "South",
},
{
name: "Lakshadweep",
image: "https://wallpapercave.com/wp/wp9215262.jpg",
about:
"India's smallest Union Territory, an archipelago of pristine coral islands.Known for turquoise lagoons, marine life, and peaceful island life away from the crowd.",
region: "South",
},
]
// Cities linked to countries
const destinations = [
{
name: "tirupathi",
image:
"https://images.pexels.com/photos/11282396/pexels-photo-11282396.jpeg",
country: "Andhra Pradesh",
},
{
name: "araku valley",
image:
"https://images.pexels.com/photos/4511301/pexels-photo-4511301.jpeg",
country: "Andhra Pradesh",
},
{
name: "vijayawada",
image:
"https://th.bing.com/th/id/R.787b006609b16d5d37fac0805965aecf?rik=sSnR5o04Y%2bq9Gw&riu=http%3a%2f%2fwww.shunya.net%2fPictures%2fSouth+India%2fVijayawada%2fVijayawada03.jpg&ehk=vsfHB9biZessFE4uokq%2fBkzjR7nYs2U5ORP05eqAb44%3d&risl=&pid=ImgRaw&r=0",
country: "Andhra Pradesh",
},
{
name: "vishakapatnam",
image:
"https://images.pexels.com/photos/244517/pexels-photo-244517.jpeg",
country: "Andhra Pradesh",
},
{
name: "lepakshi",
image:
"https://4.bp.blogspot.com/-QxN9-dEBXwY/VeMrBw6rW2I/AAAAAAAAGvY/yurLXSweNWs/s1600/lepakshi_temple_01.jpg",
country: "Andhra Pradesh",
},
{
name: "hyderabad",
image: "https://i.ytimg.com/vi/UPRKkSU5_40/maxresdefault.jpg",
country: "Telangana",
},
{
name: "charminar",
image: "https://wallpaperaccess.com/full/4495966.jpg",
country: "Telangana",
},
{
name: "golconda fort",
image:
"https://images.pexels.com/photos/18395872/pexels-photo-18395872.jpeg",
country: "Telangana",
},
{
name: "ramoji film city",
image:
"https://res.klook.com/images/fl_lossy.progressive,q_65/c_fill,w_1200,h_630/w_80,x_15,y_15,g_south_west,l_Klook_water_br_trans_yhcmh3/activities/iwu7eouzo5ytr6tocbgy/Hyderabad%20Ramoji%20Film%20City%20Tour.jpg",
country: "Telangana",
},
{
name: "warangal",
image:
"https://i.pinimg.com/originals/4c/21/ca/4c21ca4b838b29716a0c3edaf5cd3291.jpg",
country: "Telangana",
},
{
name: "bengaluru",
image:
"https://th.bing.com/th/id/R.6f248fd1b7b907c5f699b5d6a2682ce4?rik=SRSPjwzZ6Iu42A&riu=http%3a%2f%2fupload.wikimedia.org%2fwikipedia%2fcommons%2f2%2f20%2fUB_City%2c_Bangalore.JPG&ehk=JO0oLWXSNe%2fG8g5TDakuNR0wxVfAG%2b0p9WROt76KZaU%3d&risl=1&pid=ImgRaw&r=0",
country: "Karnataka",
},
{
name: "mysore",
image:
"https://images.pexels.com/photos/4134644/pexels-photo-4134644.jpeg",
country: "Karnataka",
},
{
name: "hampi",
image:
"https://tse2.mm.bing.net/th/id/OIP.yurcXJwWt5CgaAwqwV7PZgHaEP?rs=1&pid=ImgDetMain&o=7&rm=3",
country: "Karnataka",
},
{
name: "coorg",
image:
"https://www.treebo.com/blog/wp-content/uploads/2016/10/Places-to-Visit-in-Coorg-1.jpg",
country: "Karnataka",
},
{
name: "gokarna",
image:
"https://images.pexels.com/photos/11659295/pexels-photo-11659295.jpeg",
country: "Karnataka",
},
{
name: "chennai",
image:
"https://images.pexels.com/photos/14179203/pexels-photo-14179203.jpeg",
country: "Tamil Nadu",
},
{
name: "ooty",
image:
"https://3.bp.blogspot.com/-cz8zCR5RpSU/VOAtC7AVnUI/AAAAAAAAARY/AqLCT2gximg/s1600/Ooty.jpg",
country: "Tamil Nadu",
},
{
name: "kodaikanal",
image:
"https://d2rdhxfof4qmbb.cloudfront.net/wp-content/uploads/2024/04/Summer-Peak-Season-Fun-in-Kodaikanal-April-to-June-696x392.jpg",
country: "Tamil Nadu",
},
{
name: "madurai",
image:
"https://dynamic-media-cdn.tripadvisor.com/media/photoo/11/71/bf/0e/madurai-meenakshi-temple.jpg?w=800&h=500&s=1",
country: "Tamil Nadu",
},
{
name: "rameswaram",
image:
"https://imgcld.yatra.com/ytimages/image/upload/v1466054799/Rameshwaram_overview.jpg",
country: "Tamil Nadu",
},
{
name: "munnar",
image:
"https://images.pexels.com/photos/1065753/pexels-photo-1065753.jpeg",
country: "Kerala",
},
{
name: "alleppey",
image:
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQY7IFWxi1mX2LIhz7ZA2s1IiJ2Y_lsB2XUOg&s",
country: "Kerala",
},
{
name: "kochi",
image:
"https://tse1.mm.bing.net/th/id/OIP.bjqLsXXrfn44ApYhhSHNMAHaEY?rs=1&pid=ImgDetMain&o=7&rm=3",
country: "Kerala",
},
{
name: "wayanad",
image:
"https://images.pexels.com/photos/33276326/pexels-photo-33276326.jpeg",
country: "Kerala",
},
{
name: "thekkady",
image:
"https://tse1.mm.bing.net/th/id/OIP.WgYaTPRYKmcaIqzFq7FX0AHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
country: "Kerala",
},
{
name: "auroville",
image:
"https://images.pexels.com/photos/9662838/pexels-photo-9662838.jpeg",
country: "Puducherry",
},
{
name: "promenade beach",
image:
"https://www.trawell.in/admin/images/upload/09285665Pondicherry_Promenade_Beach_Main.jpg",
country: "Puducherry",
},
{
name: "paradise beach",
image:
"https://th.bing.com/th/id/R.56e229fc6d9a09ce5ab9e2f357691b35?rik=f4tJhd97tpjGGQ&riu=http%3a%2f%2fwallpapercave.com%2fwp%2fXOz5jVp.jpg&ehk=DrqrQXnyiDq0Aw2iSUEFU7LtW%2f2SHsBmV0IPyCXTsEs%3d&risl=&pid=ImgRaw&r=0",
country: "Puducherry",
},
{
name: "feench colony",
image:
"https://mysimplesojourn.com/wp-content/uploads/2019/04/french-909692_1280.jpg",
country: "Puducherry",
},
{
name: "agatti island",
image:
"https://tse2.mm.bing.net/th/id/OIP.J1eU4ZcziuRKUPhYO0xiYQHaEf?w=696&h=422&rs=1&pid=ImgDetMain&o=7&rm=3",
country: "Lakshadweep",
},
{
name: "bangaram island",
image:
"https://www.setmytrip.in/wp-content/uploads/2024/12/PSX_20241202_182051.jpg",
country: "Lakshadweep",
},
{
name: "kavaratti",
image:
"https://i.pinimg.com/736x/72/60/18/726018a48d25e8e59d0c8089858df926.jpg",
country: "Lakshadweep",
},
{
name: "kalpeni",
image:
"https://beachesofindia.in/wp-content/uploads/2017/07/Untitled-design-54-1.jpg",
country: "Lakshadweep",
},
]
// Country card
const CountryCard = ({ country, onExplore }) => {
const [flipped, setFlipped] = useState(false);
return (
<div className="col-md-4 mb-4">
<div className="card shadow">
<div
onMouseEnter={() => setFlipped(true)}
onMouseLeave={() => setFlipped(false)}
style={{
perspective: "1000px",
height: "150px",
position: "relative",
overflow: "hidden",
}}
>
<div
style={{
width: "100%",
height: "100%",
position: "relative",
transformStyle: "preserve-3d",
transition: "transform 0.6s",
transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
}}
>
<div
style={{
width: "100%",
height: "100%",
position: "absolute",
backfaceVisibility: "hidden",
}}
>
<img
src={country.image}
alt={country.name}
style={{ width: "100%", height: "100%", objectFit: "cover" }}
/>
</div>
<div
style={{
width: "100%",
height: "150px",
backgroundColor: "#f8f9fa",
position: "absolute",
transform: "rotateY(180deg)",
backfaceVisibility: "hidden",
display: "flex",
justifyContent: "center",
alignItems: "center",
padding: "10px",
textAlign: "center",
}}
>
<p>{country.about}</p>
</div>
</div>
</div>
<div className="card-body d-flex justify-content-between align-itemscenter">
<h5>{country.name}</h5>
<button
className="btn btn-info btn-sm"
onClick={() => onExplore(country.name)}
>
More Details
</button>
</div>
</div>
</div>
);
};
// City weather card
const WeatherImageFlip = ({ destination, onBook }) => {
const [flipped, setFlipped] = useState(false);
const [weatherData, setWeatherData] = useState(null);
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");
const handleMouseEnter = async () => {
setFlipped(true);
if (!weatherData) {
setLoading(true);
setError("");
try {
const res = await fetch(
`https://api.weatherapi.com/v1/current.json?key=c0b59e51aada4726b7a4435
5252706&q=${destination.name}`
);
if (!res.ok) throw new Error("City not found");
const data = await res.json();
setWeatherData(data);
} catch (err) {
setError(err.message);
} finally {
setLoading(false);
}
}
};
const handleMouseLeave = () => setFlipped(false);
 const navigate = useNavigate();
 const goToContact = () => {
    navigate("/contactus"); // navigates to Contact page
  };
return (
<div className="col-md-4 mb-4">
<div className="card shadow">
<div
onMouseEnter={handleMouseEnter}
onMouseLeave={handleMouseLeave}
style={{
perspective: "1000px",
height: "150px",
position: "relative",
overflow: "hidden",
}}
>
<div
style={{
width: "100%",
height: "100%",
position: "relative",
transformStyle: "preserve-3d",
transition: "transform 0.6s",
transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
}}
>
<div
style={{
width: "100%",
height: "100%",
position: "absolute",
backfaceVisibility: "hidden",
}}
>
<img
src={destination.image}
alt={destination.name}
style={{ width: "100%", height: "100%", objectFit: "cover" }}
/>
</div>
<div
style={{
width: "100%",
height: "165px",
backgroundColor: "#f8f9fa",
position: "absolute",
transform: "rotateY(180deg)",
backfaceVisibility: "hidden",
display: "flex",
flexDirection: "column",
justifyContent: "center",
alignItems: "center",
padding: "10px",
}}
>
<h6>{destination.name}</h6>
{loading && <p>Loading...</p>}
{error && <p className="text-danger">{error}</p>}
{weatherData && (
<>
<p>{weatherData.current.temp_c}°C</p>
<p>{weatherData.current.condition.text}</p>
<img src={weatherData.current.condition.icon} alt="icon" />
</>
)}
</div>
</div>
</div>
<div className="card-body d-flex justify-content-between align-itemscenter">
<h5>{destination.name}</h5>
<button
className="btn btn-primary btn-sm"

onClick={goToContact}
>
Enquire Now
</button>
</div>
</div>
</div>
);
};

// Main App
export default function South() {
const [activeBooking, setActiveBooking] = useState(null);
const [selectedCountry, setSelectedCountry] = useState(null);
const [region, setRegion] = useState("South");
const filteredCountries = countries.filter((c) => c.region === region);
const filteredDestinations = destinations.filter(
(d) => d.country === selectedCountry
);
return (
<div className="container mt-5">
<h2 className="text-center mb-4">South India Tourist Destinations</h2>
{!selectedCountry && !activeBooking && (
<>
<div className="container py-3 text-center">

</div>
<div className="row">
{filteredCountries.map((country, idx) => (
<CountryCard
key={idx}
country={country}
onExplore={() => setSelectedCountry(country.name)}
/>
))}
</div>
</>
)}
{selectedCountry && !activeBooking && (
<>
<button
className="btn btn-secondary mb-3"
onClick={() => setSelectedCountry(null)}
>
← Back to States
</button>
<h4 className="mb-3">Cities in {selectedCountry}</h4>
<div className="row">
{filteredDestinations.map((dest, idx) => (
<WeatherImageFlip
key={idx}
destination={dest}
onBook={setActiveBooking}
/>
))}
</div>
</>
)}

</div>
);
}