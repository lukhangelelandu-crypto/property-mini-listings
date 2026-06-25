import cozyStudio from "../assets/cozy-studio.jpg";
import seaView from "../assets/sea-view.jpg";
import luxuryVilla from "../assets/luxury-villa.jpg";

export default [
    {
        id: 1,
        title: "Sea View Apartment",
        location: "Camps Bay",
        price: 1200,
        type: "Apartment",
        available: false,
        image: seaView
    },
    {
        id: 2,
        title: "Cozy Studio",
        location: "City Bowl",
        price: 800,
        type: "Studio",
        available: true,
        image: cozyStudio
    },
    {
        id: 3,
        title: "Luxury Villa",
        location: "Clifton",
        price: 5000,
        type: "Villa",
        available: true,
        image: luxuryVilla
    }
];