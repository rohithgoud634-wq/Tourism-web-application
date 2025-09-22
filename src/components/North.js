


import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";

const countries = [

{
name: "Jammu and Kashmir",
image:
"https://images.pexels.com/photos/10975803/pexels-photo-10975803.jpeg",
about:
"Known for its stunning landscapes, snow-capped mountains, and houseboats on Dal Lake. A prime destination for adventure and spiritual seekers alike.",
region: "North",
},
{
name: "Himachal Pradesh",
image:
"https://images.pexels.com/photos/2961109/pexels-photo-2961109.jpeg",
about:
"A Himalayan state famous for hill stations like Manali and Shimla, ideal for trekking and skiing. It's a serene blend of natural beauty and Buddhist culture.",
region: "North",
},
{
name: "Punjab",
image: "https://images.pexels.com/photos/574313/pexels-photo-574313.jpeg",
about:
"The land of vibrant culture, bhangra, and the Golden Temple. Fertile fields and warm hospitality define its charm.",
region: "North",
},

{
name: "Uttarakhand",
image:"https://images.pexels.com/photos/14392872/pexels-photo-14392872.jpeg",
about:
"Called “Dev Bhoomi,” home to spiritual sites like Haridwar and Kedarnath. Its hills attract nature lovers and trekkers.",
region: "North",
},
{
name: "Haryana",
image: "https://images.unsplash.com/photo-1605469237567-a39930679526?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
about:
"Surrounds Delhi with industrial growth and historical towns. Known for its sports talent and rich agricultural base.",
region: "North",
},
{
name: "Delhi",
image:"https://s7ap1.scene7.com/is/image/incredibleindia/red-fort-delhi1-attr-hero?qlt=82&ts=1742170492880",
about:
"India's capital blends Mughal heritage with modern life. From the Red Fort to bustling markets, it's a cultural hub.",
region: "North",
},
{
name: "Uttar Pradesh",
image:
"https://www.alightindia.com/cdn/uploads/postimages/ORIGINAL/UP%20Google--95efee.jpg",
about:
"India's most populous state, known for the Taj Mahal, Varanasi, and the Ganges.It's a spiritual and historical heartland with deep political and cultural influence.",
region: "North",
},
{
name: "Rajasthan",
image:
"https://th.bing.com/th/id/OIP.703JrqNntD3BIgK0s6ItxgHaE7?rs=1&pid=ImgDetMain",
about:
"Known for royal palaces, deserts, and forts. Jaipur, Udaipur, and Jaisalmer showcase its regal past.",
region: "North",
},
{
name: "Chandigarh",
image:"https://staticimg.amarujala.com/assets/images/2022/07/13/chandigarh-news-chandigarh-latest-news-chandigarh-news-today-cadagaugdhha-ka-janasakhaya-cadagaugdhha-nayaja_1657689981.jpeg",
about:
"A modern, well-planned city designed by architect Le Corbusier.It serves as the capital of both Punjab and Haryana, known for its clean, green environment.",
region: "North",
},
]
// Cities linked to countries
const destinations = [
{
name: "srinagar",
image:
"https://milesexpedition.com/wp-content/uploads/2021/10/Dal-Lake.jpg",
country: "Jammu and Kashmir",
},
{
name: "gulmarg",
image:
"https://images.pexels.com/photos/31204372/pexels-photo-31204372.jpeg",
country: "Jammu and Kashmir",
},
{
name: "pahakgam",
image: "https://wallpapercave.com/wp/wp9433338.jpg",
country: "Jammu and Kashmir",
},
{
name: "sonamarg",
image:
"https://static2.tripoto.com/media/filter/nl/img/1359418/SpotDocument/1548685092_1548685000088.jpg",
country: "Jammu and Kashmir",
},
{
name: "vaishno devi",
image:
"https://img.veenaworld.com/wp-content/uploads/2020/06/Vaishno-Devi.jpg",
country: "Jammu and Kashmir",
},
{
name: "manali",
image:
"https://pixahive.com/wp-content/uploads/2020/09/Travel-Manali-view-point-87239-pixahive.jpg",
country: "Himachal Pradesh",
},
{
name: "shimla",
image:
"https://images.pexels.com/photos/3574440/pexels-photo-3574440.jpeg",
country: "Himachal Pradesh",
},
{
name: "dharamshala",
image:
"https://images.pexels.com/photos/2354398/pexels-photo-2354398.jpeg",
country: "Himachal Pradesh",
},
{
name: "spiti valley",
image:
"https://www.bontravelindia.com/wp-content/uploads/2023/03/Best-Places-to-Visit-in-Spiti-Himachal-Pradesh.jpg",
country: "Himachal Pradesh",
},
{
name: "kullu",
image:
"https://i.pinimg.com/originals/84/ed/16/84ed165239f3e217d6ffb72a266d15a4.jpg",
country: "Himachal Pradesh",
},
{
name: "amritsar",
image: "https://wallpaperaccess.com/full/1828859.jpg",
country: "Punjab",
},
{
name: "goldentemple",
image:
"https://images.pexels.com/photos/5458388/pexels-photo-5458388.jpeg",
country: "Punjab",
},
{
name: "wagah border",
image:
"https://akm-img-a-in.tosshub.com/indiatoday/images/story/202504/the-retreat-ceremony-at-the-attari-wagah-border-started-in-1959-and-has-been-witnessed-by-millions-o-251317187-16x9_0.jpg?VersionId=116.48slN8LEErVxtYXWXSOeh5GyE_n5&size=690:388",
country: "Punjab",
},
{
name: "jallianwala bagh",
image:
"https://www.adotrip.com/public/images/areas/master_images/60f80155134b9-Jallianwala_Bagh_Attractions.jpg",
country: "Punjab",
},
{
name: "nainital",
image:
"https://www.swantour.com/blogs/wp-content/uploads/2018/12/Nainital-Lake.jpg",
country: "Uttarakhand",
},
{
name: "mussoorie",
image:
"https://th.bing.com/th/id/OIP.N2vWgiLG7vTLPm6Q3yAnkgHaFj?rs=1&pid=ImgDetMain",
country: "Uttarakhand",
},
{
name: "rishikesh",
image:
"https://www.nativeplanet.com/img/2023/06/rishikesh34-1686056150.jpg",
country: "Uttarakhand",
},
{
name: "haridwar",
image:
"https://th.bing.com/th/id/OIP.I5SxXoUH26MYZ6ICmxmPlQHaFP?rs=1&pid=ImgDetMain",
country: "Uttarakhand",
},
{
name: "jincorbettnationalpark",
image: "https://h2.gifposter.com/bingImages/MorningElephants_1920x1080.jpg",
country: "Uttarakhand",
},
{
name: "kurukshetra",
image:
"https://th.bing.com/th/id/R.8737e4fe6b24801509614ecdda672ecd?rik=bewPpb8jq3Lb1g&riu=http%3a%2f%2ftravelguide.easemytrip.com%2fVisitUploadImages%2fKurukshetra1.jpg&ehk=%2f9BG26NjgPGym2hl%2bzBTDt%2fVdEO9WXPyB%2by%2fdiiRJRc%3d&risl=&pid=ImgRaw&r=0",
country: "Haryana",
},
{
name: "suttanpur bird sanctuary",
image:
"https://wikiwala.com/wp-content/uploads/2024/12/Untitled-design-2024-12-24T174657.825.jpg",
country: "Haryana",
},
{
name: "panipat",
image:
"https://indiano.travel/wp-content/uploads/2022/08/Landscape-photos-of-Kabuli-bagh-masjid-front-side-with-one-side-damaged-Tomb-and-wall-blue-sky-and-green-grass-Panipat-India.jpg",
country: "Haryana",
},
{
name: "morni hills",
image:
"https://www.adotrip.com/public/images/areas/5e4a587f3b3b2-Morni%20Hills%20Sight%20Seeing%20Tour.jpg",
country: "Haryana",
},
{
name: "red fort",
image: "https://i.ytimg.com/vi/Retw2dTngrU/maxresdefault.jpg",
country: "Delhi",
},
{
name: "india gate",
image:
"https://images.pexels.com/photos/789750/pexels-photo-789750.jpeg",
country: "Delhi",
},
{
name: "qutub minar",
image:
"https://ichef.bbci.co.uk/news/976/cpsprodpb/143BF/production/_124897828_gettyimages-541363304-170667a.jpg",
country: "Delhi",
},
{
name: "lotus temple",
image: "https://image3.mouthshut.com/images/imagesp/925747858s.jpg",
country: "Delhi",
},
{
name: "humayuns tomb",
image: "https://farm6.staticflickr.com/5155/7063361397_0439c303ac_z.jpg",
country: "Delhi",
},
{
name: "taj mahal",
image:
"https://puzzle-station.com/wp-content/uploads/2023/02/12395-100-078.jpg",
country: "Uttar Pradesh",
},
{
name: "varanasi",
image: "https://wallpaperaccess.com/full/2714896.jpg",
country: "Uttar Pradesh",
},
{
name: "mathura",
image:
"https://tse1.mm.bing.net/th/id/OIP.Ff3aU14fYsGeiFPBuE96jwHaFf?rs=1&pid=ImgDetMain&o=7&rm=3",
country: "Uttar Pradesh",
},
{
name: "vrindaran",
image:
"https://mediaim.expedia.com/destination/2/1afe21b9033f5b01f4ad1ff268a171be.jpg",
country: "Uttar Pradesh",
},
{
name: "lucknow",
image:
"https://tse3.mm.bing.net/th/id/OIP.aWl29VkwKArLdkdKFmyKWAHaEP?rs=1&pid=ImgDetMain&o=7&rm=3",
country: "Uttar Pradesh",
},
{
name: "jaipur",
image:
"https://cdn.audleytravel.com/-/-/79/224242204019070048176010235106079004177202133196.jpg",
country: "Rajasthan",
},
{
name: "udaipur",
image:
"https://images.pexels.com/photos/33230289/pexels-photo-33230289.jpeg",
country: "Rajasthan",
},
{
name: "jaisalmer",
image:
"https://images.pexels.com/photos/12912712/pexels-photo-12912712.jpeg",
country: "Rajasthan",
},
{
name: "jodhpur",
image:
"https://images.pexels.com/photos/2491830/pexels-photo-2491830.jpeg",
country: "Rajasthan",
},
{
name: "mountabu",
image:
"https://tse4.mm.bing.net/th/id/OIP.fEixXUkXZp2LJK8eOpqY6QHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
country: "Rajasthan",
},
{
name: "rock garden",
image:
"https://tse3.mm.bing.net/th/id/OIP.WKblY4hiRQ6BS_B65mhdwgHaE7?rs=1&pid=ImgDetMain&o=7&rm=3",
country: "Chandigarh",
},
{
name: "sukha lake",
image:
"https://chandigarhexplore.com/wp-content/uploads/2023/03/Night-At-Sukhna-Lake-2.jpg",
country: "Chandigarh",
},
{
name: "rose garden",
image: "https://wallpaperaccess.com/full/2962721.jpg",
country: "Chandigarh",
},
{
name: "pinjore garden",
image:
"https://www.adotrip.com/public/images/areas/5c74e5be3ff40-Pinjore%20Gardens%20Place%20to%20visit.jpg",
country: "Chandigarh",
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
export default function North() {
const [activeBooking, setActiveBooking] = useState(null);
const [selectedCountry, setSelectedCountry] = useState(null);
const [region, setRegion] = useState("North");

const filteredCountries = countries.filter((c) => c.region === region);
const filteredDestinations = destinations.filter(
(d) => d.country === selectedCountry
);

return (
<div className="container mt-5">
<h2 className="text-center mb-4">North India Tourist Destinations</h2>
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