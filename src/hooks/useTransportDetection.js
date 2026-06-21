import { useState, useEffect, useCallback, useRef } from 'react';
import * as tf from '@tensorflow/tfjs';
import * as cocossd from '@tensorflow-models/coco-ssd';

export const useTransportDetection = (isDetecting, videoRef) => {
  const [model, setModel] = useState(null);
  const [detectedMode, setDetectedMode] = useState(null);
  const [predictions, setPredictions] = useState([]);
  const [gpsData, setGpsData] = useState({ speed: 0, distance: 0, lastPos: null });
  const requestRef = useRef();

  // Load Model
  useEffect(() => {
    const loadModel = async () => {
      try {
        await tf.ready();
        const loadedModel = await cocossd.load();
        setModel(loadedModel);
        console.log("AI Model loaded successfully");
      } catch (err) {
        console.error("Failed to load AI model", err);
      }
    };
    loadModel();
  }, []);

  // GPS Tracking
  useEffect(() => {
    let watchId;
    if (isDetecting) {
      if ('geolocation' in navigator) {
        watchId = navigator.geolocation.watchPosition(
          (position) => {
            const { latitude, longitude, speed } = position.coords;
            // speed is in meters per second
            const speedKmh = speed ? (speed * 3.6) : 0;
            
            setGpsData((prev) => {
              let newDistance = prev.distance;
              if (prev.lastPos) {
                // simple distance calculation (Haversine formula approximation)
                const R = 6371; // km
                const dLat = (latitude - prev.lastPos.lat) * Math.PI / 180;
                const dLon = (longitude - prev.lastPos.lon) * Math.PI / 180;
                const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                          Math.cos(prev.lastPos.lat * Math.PI / 180) * Math.cos(latitude * Math.PI / 180) *
                          Math.sin(dLon/2) * Math.sin(dLon/2);
                const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
                newDistance += R * c;
              }
              return { speed: speedKmh, distance: newDistance, lastPos: { lat: latitude, lon: longitude } };
            });
          },
          (error) => console.error("GPS Error:", error),
          { enableHighAccuracy: true, maximumAge: 0 }
        );
      }
    } else {
      if (watchId) navigator.geolocation.clearWatch(watchId);
    }
    return () => {
      if (watchId) navigator.geolocation.clearWatch(watchId);
    };
  }, [isDetecting]);

  // AI Detection Loop
  const detectFrame = useCallback(async () => {
    if (model && videoRef.current && videoRef.current.video.readyState === 4 && isDetecting) {
      const video = videoRef.current.video;
      const preds = await model.detect(video);
      setPredictions(preds);

      // Simple Logic: check if a transport-related object is detected
      const transportClasses = ['car', 'bus', 'train', 'bicycle', 'motorcycle'];
      const found = preds.find(p => transportClasses.includes(p.class));
      
      if (found) {
        setDetectedMode(found.class);
      } else if (gpsData.speed > 20) {
        // Fallback: If moving fast but don't see a vehicle, assume car or bus
        setDetectedMode('car');
      } else if (gpsData.speed > 5) {
        setDetectedMode('bicycle');
      } else {
        setDetectedMode('person'); // walking
      }
    }
    if (isDetecting) {
      requestRef.current = requestAnimationFrame(detectFrame);
    }
  }, [model, videoRef, isDetecting, gpsData.speed]);

  useEffect(() => {
    if (isDetecting) {
      requestRef.current = requestAnimationFrame(detectFrame);
    } else {
      cancelAnimationFrame(requestRef.current);
    }
    return () => cancelAnimationFrame(requestRef.current);
  }, [isDetecting, detectFrame]);

  return { detectedMode, predictions, distance: gpsData.distance, speed: gpsData.speed };
};
