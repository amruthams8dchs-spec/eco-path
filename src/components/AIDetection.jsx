import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Camera, Navigation, Leaf, Zap, CloudOff } from 'lucide-react';
import Webcam from 'react-webcam';
import { GoogleMap, useJsApiLoader, Marker, DirectionsRenderer } from '@react-google-maps/api';
import { useTransportDetection } from '../hooks/useTransportDetection';

const TRANSPORT_MODES = [
  { id: 'petrol_car', name: 'Petrol Car', co2: 0.192, coins: 0, icon: '🚗', color: '#ef4444', gMapMode: 'DRIVING' },
  { id: 'diesel_car', name: 'Diesel Car', co2: 0.171, coins: 0, icon: '🚙', color: '#f97316', gMapMode: 'DRIVING' },
  { id: 'ev_car', name: 'EV', co2: 0.053, coins: 4, icon: '⚡', color: '#3b82f6', gMapMode: 'DRIVING' },
  { id: 'carpool', name: 'Carpool', co2: 0.064, coins: 3, icon: '🚘', color: '#6366f1', gMapMode: 'DRIVING' },
  { id: 'motorcycle', name: 'Motorcycle', co2: 0.103, coins: 2, icon: '🏍️', color: '#8b5cf6', gMapMode: 'DRIVING' },
  { id: 'bus', name: 'Bus', co2: 0.105, coins: 5, icon: '🚌', color: '#f59e0b', gMapMode: 'TRANSIT', transitMode: 'BUS' },
  { id: 'metro', name: 'Metro', co2: 0.041, coins: 6, icon: '🚇', color: '#06b6d4', gMapMode: 'TRANSIT', transitMode: 'SUBWAY' },
  { id: 'bicycle', name: 'Bicycle', co2: 0, coins: 8, icon: '🚲', color: '#34d399', gMapMode: 'BICYCLING' },
  { id: 'walking', name: 'Walking', co2: 0, coins: 10, icon: '🚶', color: '#10b981', gMapMode: 'WALKING' }
];

const aiModeMap = {
  'person': 'walking',
  'bicycle': 'bicycle',
  'bus': 'bus',
  'train': 'metro',
  'car': 'petrol_car', // Fallback for live camera if unspecific
  'motorcycle': 'motorcycle'
};

const googleMapOptions = {
  disableDefaultUI: true,
  zoomControl: true,
  styles: [
    { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
    { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
    { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
    { featureType: "administrative.locality", elementType: "labels.text.fill", stylers: [{ color: "#d59563" }] },
    { featureType: "poi", elementType: "labels.text.fill", stylers: [{ color: "#d59563" }] },
    { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#263c3f" }] },
    { featureType: "poi.park", elementType: "labels.text.fill", stylers: [{ color: "#6b9a76" }] },
    { featureType: "road", elementType: "geometry", stylers: [{ color: "#38414e" }] },
    { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#212a37" }] },
    { featureType: "road", elementType: "labels.text.fill", stylers: [{ color: "#9ca5b3" }] },
    { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#746855" }] },
    { featureType: "road.highway", elementType: "geometry.stroke", stylers: [{ color: "#1f2835" }] },
    { featureType: "road.highway", elementType: "labels.text.fill", stylers: [{ color: "#f3d19c" }] },
    { featureType: "transit", elementType: "geometry", stylers: [{ color: "#2f3948" }] },
    { featureType: "transit.station", elementType: "labels.text.fill", stylers: [{ color: "#d59563" }] },
    { featureType: "water", elementType: "geometry", stylers: [{ color: "#17263c" }] },
    { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#515c6d" }] },
    { featureType: "water", elementType: "labels.text.stroke", stylers: [{ color: "#17263c" }] },
  ]
};

const AIDetection = () => {
  const [isDetecting, setIsDetecting] = useState(false);
  const webcamRef = useRef(null);
  
  // LIVE Detection Logic
  const { detectedMode: rawAiMode, predictions, distance: liveDistance, speed } = useTransportDetection(isDetecting, webcamRef);
  const mappedAiModeId = aiModeMap[rawAiMode] || 'petrol_car';
  const liveMode = TRANSPORT_MODES.find(m => m.id === mappedAiModeId) || TRANSPORT_MODES[0];
  
  const liveCo2Emitted = (liveMode.co2 * liveDistance).toFixed(3);
  const liveCarCo2 = 0.192 * liveDistance;
  const liveCo2Saved = Math.max(0, liveCarCo2 - (liveMode.co2 * liveDistance)).toFixed(3);
  const liveCoinsEarned = Math.floor(liveMode.coins * liveDistance);

  // ROUTE Planning Logic
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [position] = useState({ lat: 28.6139, lng: 77.2090 });
  const [directionsResponse, setDirectionsResponse] = useState(null);
  const [plannedModeId, setPlannedModeId] = useState('petrol_car');
  const [plannedDistanceKm, setPlannedDistanceKm] = useState(0);

  const plannedMode = TRANSPORT_MODES.find(m => m.id === plannedModeId);

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_MAPS_API_KEY
  });

  async function calculateRoute() {
    if (source === '' || destination === '') return;
    
    // eslint-disable-next-line no-undef
    const directionsService = new google.maps.DirectionsService();
    
    const request = {
      origin: source,
      destination: destination,
      // eslint-disable-next-line no-undef
      travelMode: google.maps.TravelMode[plannedMode.gMapMode]
    };

    if (plannedMode.gMapMode === 'TRANSIT') {
      // eslint-disable-next-line no-undef
      request.transitOptions = { modes: [google.maps.TransitMode[plannedMode.transitMode]] };
    }

    try {
      const results = await directionsService.route(request);
      setDirectionsResponse(results);
      
      const distMeters = results.routes[0]?.legs[0]?.distance?.value || 0;
      setPlannedDistanceKm(distMeters / 1000);
    } catch (error) {
      console.error("Error fetching directions", error);
      alert(`Could not find a valid ${plannedMode.name} route between these locations.`);
      setDirectionsResponse(null);
      setPlannedDistanceKm(0);
    }
  }

  // Planned stats
  const plannedCo2 = (plannedMode.co2 * plannedDistanceKm).toFixed(2);
  const baselineCo2 = 0.192 * plannedDistanceKm;
  const savingsPercent = baselineCo2 > 0 ? Math.max(0, Math.round(((baselineCo2 - plannedCo2) / baselineCo2) * 100)) : 0;

  useEffect(() => {
    if (isDetecting && 'speechSynthesis' in window) {
      const msg = new SpeechSynthesisUtterance(`Started eco-path detection. AI vision active.`);
      window.speechSynthesis.speak(msg);
    }
  }, [isDetecting]);

  return (
    <section id="detect" style={{ padding: 'var(--spacing-xl) 0' }}>
      <div className="container">
        <h2 className="section-title">
          Smart Live <span className="text-gradient">Navigation & AI Detection</span>
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
          
          {/* NAVIGATION AND PLANNER PANEL */}
          <div className="glass-panel" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem', flexDirection: 'column' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.5rem' }}>
                <input 
                  type="text" 
                  placeholder="Source Location..." 
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-primary)', color: 'white' }}
                />
                <input 
                  type="text" 
                  placeholder="Destination..." 
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-primary)', color: 'white' }}
                />
              </div>

              <select 
                value={plannedModeId}
                onChange={(e) => setPlannedModeId(e.target.value)}
                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-primary)', color: 'white', outline: 'none' }}
              >
                {TRANSPORT_MODES.map(mode => (
                  <option key={mode.id} value={mode.id}>
                    {mode.icon} {mode.name} ({mode.co2 > 0 ? `${mode.co2}kg/km` : 'Zero Emissions'})
                  </option>
                ))}
              </select>

              <button className="btn-primary" style={{ padding: '0.75rem' }} onClick={calculateRoute}>
                <Navigation size={18} /> Show Route & Impact
              </button>
            </div>

            {plannedDistanceKm > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Trip Distance</span>
                  <span style={{ fontWeight: 'bold', fontSize: '1.25rem' }}>{plannedDistanceKm.toFixed(1)} km</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Est. CO₂ Emitted</span>
                  <span style={{ fontWeight: 'bold', fontSize: '1.25rem', color: plannedMode.co2 > 0.1 ? '#ef4444' : 'var(--neon-green)' }}>
                    {plannedCo2} kg
                  </span>
                </div>
                
                {savingsPercent > 0 && (
                  <motion.div 
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    style={{ marginTop: '1rem', background: 'var(--neon-green)', color: 'black', padding: '0.5rem', borderRadius: '8px', textAlign: 'center', fontWeight: 'bold' }}
                  >
                    🎉 You save {savingsPercent}% carbon vs a Petrol Car!
                  </motion.div>
                )}
              </motion.div>
            )}
            
            <div style={{ height: '350px', borderRadius: '8px', overflow: 'hidden', zIndex: 0 }}>
              {isLoaded ? (
                <GoogleMap
                  mapContainerStyle={{ width: '100%', height: '100%' }}
                  center={position}
                  zoom={13}
                  options={googleMapOptions}
                >
                  {directionsResponse && (
                    <DirectionsRenderer 
                      directions={directionsResponse} 
                      options={{ polylineOptions: { strokeColor: plannedMode.color } }}
                    />
                  )}
                  {!directionsResponse && <Marker position={position} />}
                </GoogleMap>
              ) : (
                <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
                  Loading Google Maps...
                </div>
              )}
            </div>
          </div>

          {/* AI CAMERA & LIVE STATS PANEL */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            
            <div className="glass-panel" style={{ padding: '1rem', position: 'relative', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: isDetecting ? 'var(--neon-green)' : 'red', boxShadow: isDetecting ? '0 0 10px var(--neon-green)' : 'none' }}></div>
                  <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                    {isDetecting ? 'Live AI Active' : 'Camera Offline'}
                  </span>
                </div>
                <button 
                  className="btn-primary" 
                  onClick={() => setIsDetecting(!isDetecting)}
                  style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                >
                  <Camera size={16} /> {isDetecting ? 'Stop Tracker' : 'Start Live Tracker'}
                </button>
              </div>

              <div style={{ 
                background: '#000', 
                borderRadius: '8px', 
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid #222',
                aspectRatio: '16/9'
              }}>
                {!isDetecting ? (
                  <div style={{ textAlign: 'center', color: '#555' }}>
                    <Camera size={48} style={{ margin: '0 auto', marginBottom: '1rem', opacity: 0.5 }} />
                    <p>Click Start to initialize TFJS AI Model</p>
                  </div>
                ) : (
                  <>
                    <Webcam
                      ref={webcamRef}
                      muted={true}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                    
                    <motion.div 
                      animate={{ top: ['0%', '100%', '0%'] }}
                      transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                      style={{
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        height: '2px',
                        background: 'var(--neon-green)',
                        boxShadow: '0 0 15px var(--neon-green)',
                        zIndex: 10
                      }}
                    />

                    {predictions.map((pred, i) => (
                      <div
                        key={i}
                        style={{
                          position: 'absolute',
                          left: `${(pred.bbox[0] / 640) * 100}%`,
                          top: `${(pred.bbox[1] / 480) * 100}%`,
                          width: `${(pred.bbox[2] / 640) * 100}%`,
                          height: `${(pred.bbox[3] / 480) * 100}%`,
                          border: `2px solid ${liveMode.color}`,
                          boxShadow: `0 0 10px ${liveMode.color}40`,
                          zIndex: 20
                        }}
                      >
                        <span style={{ 
                          background: liveMode.color, 
                          color: '#000', 
                          padding: '2px 4px', 
                          fontSize: '0.75rem',
                          fontWeight: 'bold',
                          position: 'absolute',
                          top: -24
                        }}>
                          {pred.class} ({Math.round(pred.score * 100)}%)
                        </span>
                      </div>
                    ))}
                  </>
                )}
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '1.5rem', flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                <div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Live Detected Mode</p>
                  <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: liveMode.color }}>
                    {liveMode.icon} {liveMode.name}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Live Distance</p>
                  <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                    {liveDistance.toFixed(2)} km
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Current Speed</p>
                  <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                    {speed.toFixed(0)} km/h
                  </p>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '1rem', borderRadius: '8px' }}>
                  <CloudOff size={20} color="#ef4444" style={{ marginBottom: '0.5rem' }} />
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>CO₂ Emitted</p>
                  <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#ef4444' }}>{liveCo2Emitted} kg</p>
                </div>
                
                <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)', padding: '1rem', borderRadius: '8px' }}>
                  <Leaf size={20} color="var(--emerald-500)" style={{ marginBottom: '0.5rem' }} />
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>CO₂ Saved</p>
                  <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--emerald-500)' }}>{liveCo2Saved} kg</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(16, 185, 129, 0.1))', padding: '1rem', borderRadius: '8px' }}>
                <div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Green Coins Earning</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Zap size={24} color="var(--neon-green)" />
                    <span style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--neon-green)' }}>
                      +{liveCoinsEarned}
                    </span>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Rate</p>
                  <p style={{ fontWeight: 'bold' }}>{liveMode.coins} coins/km</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default AIDetection;
