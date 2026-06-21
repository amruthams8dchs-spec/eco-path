import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, MapPin, Navigation, ShieldCheck, ShieldAlert, BadgeCheck, AlertTriangle, IndianRupee, Leaf, Clock, Star, Car } from 'lucide-react';
import { GoogleMap, useJsApiLoader, DirectionsRenderer, Marker } from '@react-google-maps/api';

const MOCK_STUDENTS = [
  { id: 1, name: "Rahul Verma", routeMatch: 95, deviation: "0.2 km", rating: 4.8, verified: true, vehicle: "Hyundai i20", seats: 3 },
  { id: 2, name: "Sneha Patel", routeMatch: 88, deviation: "1.1 km", rating: 4.9, verified: true, vehicle: "Tata Nexon EV", seats: 2 },
  { id: 3, name: "Arjun Singh", routeMatch: 82, deviation: "1.8 km", rating: 4.5, verified: false, vehicle: "Honda City", seats: 4 }
];

const googleMapOptions = {
  disableDefaultUI: true,
  zoomControl: true,
  styles: [
    { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
    { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
    { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
    { featureType: "administrative.locality", elementType: "labels.text.fill", stylers: [{ color: "#d59563" }] },
    { featureType: "poi", elementType: "labels.text.fill", stylers: [{ color: "#d59563" }] },
    { featureType: "road", elementType: "geometry", stylers: [{ color: "#38414e" }] },
    { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#212a37" }] },
    { featureType: "water", elementType: "geometry", stylers: [{ color: "#17263c" }] }
  ]
};

const SmartCarpool = () => {
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [time, setTime] = useState('');
  const [seats, setSeats] = useState(1);
  const [isSearching, setIsSearching] = useState(false);
  const [matchedRides, setMatchedRides] = useState([]);
  const [selectedRide, setSelectedRide] = useState(null);
  const [selectedRouteIndex, setSelectedRouteIndex] = useState(0);
  const [travelMode, setTravelMode] = useState('DRIVING');

  
  // Map State
  const [directionsResponse, setDirectionsResponse] = useState(null);
  const [distanceKm, setDistanceKm] = useState(0);
  const [pickupPoints, setPickupPoints] = useState([]);

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_MAPS_API_KEY
  });

  const handleSearch = async () => {
    if (!source || !destination) return;
    
    setIsSearching(true);
    setMatchedRides([]);
    setSelectedRide(null);
    setSelectedRouteIndex(0);
    setDirectionsResponse(null);

    // 1. Fetch Route
    // eslint-disable-next-line no-undef
    const directionsService = new google.maps.DirectionsService();
    try {
      const results = await directionsService.route({
        provideRouteAlternatives: true,
        origin: source,
        destination: destination,
        // eslint-disable-next-line no-undef
        travelMode: google.maps.TravelMode[travelMode],
        ...(travelMode === 'TRANSIT' ? { transitOptions: { modes: [google.maps.TransitMode.BUS] } } : {}),
      });
      setDirectionsResponse(results);
      setSelectedRouteIndex(0);
      const dist = results.routes[0]?.legs[0]?.distance?.value / 1000 || 0;
      setDistanceKm(dist);
      
      // Create Mock Pickup Points along the route (e.g. Metro/College gate)
      const path = results.routes[0].overview_path;
      if (path && path.length > 5) {
        setPickupPoints([
          { lat: path[Math.floor(path.length * 0.2)].lat(), lng: path[Math.floor(path.length * 0.2)].lng(), name: "Metro Station North" },
          { lat: path[Math.floor(path.length * 0.8)].lat(), lng: path[Math.floor(path.length * 0.8)].lng(), name: "College Main Gate" }
        ]);
      }
    } catch (err) {
      console.error(err);
      alert("Could not calculate route.");
    }

    // 2. Simulate AI matching delay
    setTimeout(() => {
      setMatchedRides(MOCK_STUDENTS);
      setIsSearching(false);
    }, 1500);
  };

  const handleSelectRide = (ride) => {
    setSelectedRide(ride);
  };

  // Calculations
  const passengers = selectedRide ? Math.min(parseInt(seats) + 1, selectedRide.seats + 1) : 1;
  const costPerKm = 8; // base fuel cost per km in INR
  const totalFuelCost = distanceKm * costPerKm;
  const splitCost = totalFuelCost / passengers;
  const moneySaved = totalFuelCost - splitCost;
  const co2Prevented = (passengers - 1) * distanceKm * 0.192; // 192g CO2 per km for a car

  return (
    <section id="carpool" style={{ padding: 'var(--spacing-xl) 0', background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
          <div style={{ background: 'var(--neon-green)', padding: '0.75rem', borderRadius: '12px', color: '#000' }}>
            <Users size={32} />
          </div>
          <div>
            <h2 className="section-title" style={{ margin: 0, textAlign: 'left' }}>
              Smart AI <span className="text-gradient">Student Carpool</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>Find safe, verified rides with students on your exact route.</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
          
          {/* COLUMN 1: Create Ride & Matches */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* Form Panel */}
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Car size={20} className="text-gradient" /> Find a Ride
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <input type="text" placeholder="Start Location (e.g. Hostel)" value={source} onChange={e => setSource(e.target.value)} style={inputStyle} />
                <input type="text" placeholder="Destination (e.g. Science Block)" value={destination} onChange={e => setDestination(e.target.value)} style={inputStyle} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                  <input type="time" value={time} onChange={e => setTime(e.target.value)} style={inputStyle} />
                  <select value={seats} onChange={e => setSeats(e.target.value)} style={inputStyle}>
                    <option value="1">1 Seat</option>
                    <option value="2">2 Seats</option>
                    <option value="3">3 Seats</option>
                    <option value="4">4 Seats</option>
                  </select>
                  <select value={travelMode} onChange={e => setTravelMode(e.target.value)} style={inputStyle}>
                    <option value="DRIVING">Driving</option>
                    <option value="WALKING">Walking</option>
                    <option value="BICYCLING">Bicycling</option>
                    <option value="TRANSIT">Transit</option>
                  </select>
                </div>
                <button className="btn-primary" onClick={handleSearch} disabled={isSearching} style={{ padding: '0.75rem', marginTop: '0.5rem', width: '100%' }}>
                  {isSearching ? 'AI Searching Routes...' : 'Find Matches'}
                </button>
              </div>
            </div>

            {/* AI Matches Feed */}
            <AnimatePresence>
              {matchedRides.length > 0 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-panel" style={{ padding: '1.5rem', flex: 1, overflowY: 'auto' }}>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>AI Match Results</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {matchedRides.map(ride => (
                      <div 
                        key={ride.id} 
                        onClick={() => handleSelectRide(ride)}
                        style={{ 
                          background: selectedRide?.id === ride.id ? 'rgba(0,255,136,0.1)' : 'rgba(255,255,255,0.03)', 
                          border: `1px solid ${selectedRide?.id === ride.id ? 'var(--neon-green)' : 'var(--glass-border)'}`,
                          padding: '1rem', 
                          borderRadius: '12px',
                          cursor: 'pointer',
                          transition: 'all 0.2s'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                          <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{ride.name}</span>
                          <span style={{ background: 'var(--neon-green)', color: '#000', padding: '2px 8px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 'bold' }}>
                            {ride.routeMatch}% Match
                          </span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Star size={14} color="#f59e0b" /> {ride.rating}</span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={14} /> +{ride.deviation} dev.</span>
                          <span>{ride.vehicle}</span>
                        </div>
                        {ride.verified ? (
                          <span style={{ color: 'var(--emerald-500)', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <BadgeCheck size={14} /> College Verified
                          </span>
                        ) : (
                          <span style={{ color: '#ef4444', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <ShieldAlert size={14} /> Unverified
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* COLUMN 2: Map & Analytics */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* Interactive Route Map */}
            <div className="glass-panel" style={{ padding: '1rem', height: '400px', display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Live Route & Pickups</h3>
              <div style={{ flex: 1, borderRadius: '12px', overflow: 'hidden' }}>
                {isLoaded ? (
                  <GoogleMap
                    mapContainerStyle={{ width: '100%', height: '100%' }}
                    center={{ lat: 28.6139, lng: 77.2090 }} // Default
                    zoom={12}
                    options={googleMapOptions}
                  >
                    {directionsResponse && directionsResponse.routes.map((route, idx) => (
                      <DirectionsRenderer
                        key={idx}
                        directions={{ ...directionsResponse, routes: [route] }}
                        options={{
                          polylineOptions: {
                            strokeColor: idx === selectedRouteIndex ? "#22c55e" : "#888888",
                            strokeWeight: idx === selectedRouteIndex ? 6 : 4,
                            strokeOpacity: idx === selectedRouteIndex ? 1.0 : 0.6,
                          },
                        }}
                      />
                    ))}
                    {selectedRide && pickupPoints.map((pt, i) => (
                      <Marker 
                        key={i} 
                        position={pt} 
                        label={{ text: `Pick ${i+1}`, color: '#fff', fontSize: '10px' }}
                      />
                    ))}
                    {/* Route List */}
                    {directionsResponse && directionsResponse.routes.map((route, idx) => (
                       <div
                         key={`route-${idx}`}
                         onClick={() => {
                           setSelectedRouteIndex(idx);
                           const km = route.legs[0].distance.value / 1000 || 0;
                           setDistanceKm(km);
                         }}
                         style={{
                           padding: '0.5rem',
                           marginTop: '0.5rem',
                           background: idx === selectedRouteIndex ? 'rgba(34,197,94,0.1)' : 'rgba(255,255,255,0.03)',
                           border: `1px solid ${idx === selectedRouteIndex ? '#22c55e' : '#888888'}`,
                           borderRadius: '8px',
                           cursor: 'pointer',
                         }}
                       >
                         <strong>Option {idx + 1}:</strong> {route.legs[0].distance.text}, {route.legs[0].duration.text}
                       </div>
                    ))}
                  </GoogleMap>
                ) : (
                  <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading Maps...</div>
                )}
              </div>
            </div>

            {/* Split Analytics & Safety Panel */}
            <AnimatePresence>
              {selectedRide && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  
                  {/* Economics & Environment */}
                  <div className="glass-panel" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <h4 style={{ margin: 0, fontSize: '1rem', color: 'var(--text-secondary)' }}>Split Analytics</h4>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.85rem' }}>Your Share</span>
                      <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--neon-green)', display: 'flex', alignItems: 'center' }}>
                        <IndianRupee size={20} /> {Math.round(splitCost)}
                      </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Total Savings</span>
                      <span style={{ fontWeight: 'bold' }}>₹{Math.round(moneySaved)}</span>
                    </div>
                    <div style={{ borderTop: '1px solid var(--glass-border)', margin: '0.5rem 0' }}></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--emerald-500)' }}>
                        <Leaf size={14} /> CO₂ Reduced
                      </span>
                      <span style={{ fontWeight: 'bold', color: 'var(--emerald-500)' }}>{co2Prevented.toFixed(2)} kg</span>
                    </div>
                  </div>

                  {/* Safety & Action */}
                  <div className="glass-panel" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <h4 style={{ margin: 0, fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Ride Safety</h4>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--emerald-500)', fontSize: '0.85rem' }}>
                        <ShieldCheck size={18} /> Student ID Verified
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--emerald-500)', fontSize: '0.85rem' }}>
                        <BadgeCheck size={18} /> College Email Auth
                      </div>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                      <button className="btn-primary" style={{ flex: 1, padding: '0.75rem', fontSize: '0.9rem' }}>Confirm</button>
                      <button style={{ 
                        background: 'rgba(239, 68, 68, 0.1)', 
                        color: '#ef4444', 
                        border: '1px solid rgba(239, 68, 68, 0.3)', 
                        borderRadius: '8px', 
                        padding: '0 1rem',
                        cursor: 'pointer'
                      }}>
                        SOS
                      </button>
                    </div>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </div>
    </section>
  );
};

const inputStyle = {
  width: '100%', 
  padding: '0.75rem', 
  borderRadius: '8px', 
  border: '1px solid var(--glass-border)', 
  background: 'rgba(0,0,0,0.3)', 
  color: 'white',
  outline: 'none'
};

export default SmartCarpool;
