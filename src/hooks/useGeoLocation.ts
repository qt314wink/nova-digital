import { useState, useEffect, useCallback } from 'react';

interface GeoState {
  location: {
    latitude: number;
    longitude: number;
    city: string | null;
    region: string | null;
    country: string | null;
  } | null;
  loading: boolean;
  error: string | null;
  permission: 'granted' | 'denied' | 'prompt' | null;
}

export function useGeoLocation() {
  const [state, setState] = useState<GeoState>({
    location: null,
    loading: false,
    error: null,
    permission: null,
  });

  const detectLocation = useCallback(() => {
    setState(prev => ({ ...prev, loading: true, error: null }));

    if (!navigator.geolocation) {
      setState(prev => ({ ...prev, loading: false, error: 'Geolocation not supported' }));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        
        // Try to get city from reverse geocoding
        let city = null;
        let region = null;
        let country = null;
        
        try {
          const response = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
          );
          const data = await response.json();
          city = data.city || data.locality || null;
          region = data.principalSubdivision || null;
          country = data.countryName || null;
        } catch {
          // Fallback: use timezone to guess region
          const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
          region = tz.split('/')[1]?.replace('_', ' ') || null;
          country = tz.split('/')[0] || null;
        }

        setState({
          location: { latitude, longitude, city, region, country },
          loading: false,
          error: null,
          permission: 'granted',
        });
      },
      (err) => {
        setState(prev => ({
          ...prev,
          loading: false,
          error: err.message,
          permission: err.code === 1 ? 'denied' : 'prompt',
        }));
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 }
    );
  }, []);

  useEffect(() => {
    // Check if permission API is available
    if (navigator.permissions) {
      navigator.permissions.query({ name: 'geolocation' as PermissionName }).then((result) => {
        setState(prev => ({ ...prev, permission: result.state as GeoState['permission'] }));
        if (result.state === 'granted') {
          detectLocation();
        }
      });
    }
  }, [detectLocation]);

  // Estimate distance from SF (default location)
  const getDistanceFromSF = useCallback(() => {
    if (!state.location) return null;
    const sfLat = 37.7749;
    const sfLon = -122.4194;
    const R = 3959; // Earth's radius in miles
    const dLat = (state.location.latitude - sfLat) * Math.PI / 180;
    const dLon = (state.location.longitude - sfLon) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(sfLat * Math.PI / 180) * Math.cos(state.location.latitude * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.round(R * c);
  }, [state.location]);

  return { ...state, detectLocation, getDistanceFromSF };
}
