import React from "react";
const MapView = ({ latitude, longitude }) => {
    
    return (
        <iframe
            width="500"
            height="500"
            src={`https://maps.google.com/maps?q=${latitude},${longitude}&hl=en&z=14&output=embed`}
            title="map"
        />
    );
};
export default MapView;