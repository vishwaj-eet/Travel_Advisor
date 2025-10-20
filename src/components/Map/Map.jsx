import React from "react";
import GoogleMapReact from "google-map-react";
import { Paper, Typography, useMediaQuery } from "@material-ui/core";
import LocationOnOutlinedIcon from "@material-ui/icons/LocationOnOutlined";
import Rating from "@material-ui/lab/Rating";
import useStyles from "./styles.js";
import mapStyles from "./mapStyles.js";

const Map = ({ setCoordinates, setBounds, coordinates = { lat: 0, lng: 0 }, places = [], setChildClicked}) => {
  const classes = useStyles();
  const isDesktop = useMediaQuery("(min-width:600px)");

  const mapOptions = {
    disableDefaultUI: false,
    zoomControl: true,
    clickableIcons: false,
    styles: [
      { featureType: "poi", elementType: "labels.icon", stylers: [{ visibility: "off" }] },
      { featureType: "poi.business", elementType: "labels.icon", stylers: [{ visibility: "off" }] },
    ],
  };

  return (
    <div className={classes.mapContainer}>
      <GoogleMapReact
        bootstrapURLKeys={{
          key: process.env.REACT_APP_GOOGLE_MAPS_API_KEY,
          libraries: ["places"],
        }}
        defaultCenter={coordinates}
        center={coordinates}
        defaultZoom={14}
        margin={[50, 50, 50, 50]}
        options={{
          disableDefaultUI: true,
          zoomControl: true,
          styles: mapStyles,
        }}
        onChange={(e) => {
          if (!e) return;
          setCoordinates({ lat: e.center.lat, lng: e.center.lng });
          const ne = e.marginBounds?.ne;
          const sw = e.marginBounds?.sw;
          if (ne && sw) setBounds({ ne, sw });
        }}
        onChildClick={(child) => setChildClicked(child)}
      >
        {places.map((place, i) => (
          <div
            className={classes.markerContainer}
            lat={
              Number(place.latitude) ||
              Number(place?.location?.latitude) ||
              coordinates.lat
            }
            lng={
              Number(place.longitude) ||
              Number(place?.location?.longitude) ||
              coordinates.lng
            }
            key={i}
          >
            {/* ternary must be inside JSX braces so React evaluates it */}
            {isDesktop ? (
              <Paper elevation={3} className={classes.paper}>
                <Typography
                  className={classes.typography}
                  variant="subtitle2"
                  gutterBottom
                >
                  {place.name}
                </Typography>
                <img
                  className={classes.pointer}
                  src={
                    place.photo?.images?.large?.url ||
                    place.photo?.images?.medium?.url ||
                    "https://www.foodserviceandhospitality.com/wp-content/uploads/2016/09/Restaurant-Placeholder-001.jpg"
                  }
                  alt={place.name}
                />
                <Rating
                  size="small"
                  value={Number(place.rating) || 0}
                  readOnly
                />
              </Paper>
            ) : (
              <LocationOnOutlinedIcon color="primary" fontSize="large" />
            )}
          </div>
        ))}
      </GoogleMapReact>
    </div>
  );
};

export default Map;
