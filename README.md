# Travel Advisor - Travel Recommendation Web App

A modern React-based web application that helps users discover restaurants, hotels, and attractions based on their location. The app leverages Google Maps API and Material-UI for an intuitive user experience.

<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/03fb5e45-1b34-46dc-92be-a452070e4299" />


## Features

- **Location-Based Search**: Automatically detects user location using geolocation
- **Interactive Map**: Displays places on Google Maps with markers and details
- **Place Filtering**: Filter places by type (restaurants, hotels, attractions) and rating
- **Place Details**: View comprehensive information about each place including reviews and ratings
- **Responsive Design**: Built with Material-UI for a modern, responsive interface
- **Real-time Updates**: Dynamically loads places as map bounds change

## Tech Stack

- **Frontend Framework**: React 18.2.0
- **UI Library**: Material-UI (Core, Icons, Lab)
- **Mapping**: Google Map React & Google Maps API
- **HTTP Client**: Axios
- **Styling**: Material-UI components with custom styles
- **Build Tool**: Create React App

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Google Maps API key

### Steps

1. Clone the repository:

```bash
git clone https://github.com/yourusername/travel-advisor.git
cd travel-advisor
```

2. Install dependencies:

```bash
npm install
```

3. Set up your Google Maps API key:

   - Get an API key from [Google Cloud Console](https://console.cloud.google.com/)
   - Add your API key to the appropriate configuration file in `src/api/index.js`

4. Start the development server:

```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## Available Scripts

### `npm start`

Runs the app in development mode. Open [http://localhost:3000](http://localhost:3000) to view it in your browser. The page will reload when you make changes.

### `npm run build`

Builds the app for production to the `build` folder. The build is minified and optimized for the best performance.


## Project Structure

```
src/
├── components/
│   ├── Header/          # App header with search functionality
│   ├── List/            # List view of places
│   ├── Map/             # Google Map integration
│   └── PlaceDetails/    # Individual place details card
├── api/                 # API integration and data fetching
├── App.js              # Main application component
└── index.js            # Application entry point
```

## How It Works

### Step-by-Step Flow:

1. **Initial Load & Geolocation**

   - App requests user's browser location permission
   - Automatically detects current latitude and longitude
   - Sets initial map center to user's location

2. **Header Search**

   - User can search for any city or location using the search bar
   - Google Autocomplete provides location suggestions
   - Clicking a suggestion updates the map to that location

3. **Map Display**

   - Google Map displays at selected location with zoom level 14
   - Shows all places as markers with star ratings
   - Users can pan and zoom the map to explore different areas

4. **Boundary Detection**

   - As user moves the map, the visible area boundaries are captured
   - Southwest (bottom-left) and Northeast (top-right) coordinates are detected
   - Triggers automatic data fetch for the new area

5. **API Data Fetching**

   - When map bounds change, the app queries the Travel Advisor API
   - Fetches places (restaurants, hotels, or attractions) within the visible boundaries
   - Only displays places with valid names and at least 1 review

6. **Type Filtering**

   - User selects from three categories: Restaurants, Hotels, or Attractions
   - Clicking a type triggers a new API request for that category
   - Results update instantly on map and list

7. **Rating Filtering**

   - User adjusts minimum rating slider (0-5 stars)
   - App filters the fetched places to show only those meeting the rating threshold
   - Filtered results appear in both the list and map

8. **Place Details**

   - Clicking a place marker or list item shows detailed information
   - Displays: name, rating, address, phone, website, reviews, and photos
   - Users can navigate to place's website or call the business

9. **Responsive Layout**
   - On desktop: List on left (25%), Map on right (75%)
   - On mobile: Stacked layout with list on top, map below
   - Smooth transitions and loading indicators for better UX

## API Integration

The app uses the **RapidAPI Travel Advisor API** for real-world place data.

**Key Details:**

- Fetches data based on geographic boundaries (latitude/longitude)
- Supports three place types: restaurants, hotels, attractions
- Returns place information including ratings, reviews, contact details, and images
- Configuration done via environment variables for API keys
