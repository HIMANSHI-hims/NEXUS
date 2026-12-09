
import { useEffect, useState } from 'react';
import { getServicesHealth } from '../services/api';

function useServiceHealth() {
  const [services, setServices] = useState([]);
  const [activeServices, setActiveServices] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function fetchServiceHealth() {
      try {
        const data = await getServicesHealth();

        if (isMounted) {
          setServices(data.services || []);
          setActiveServices(data.active_services);
          setError('');
        }
      } catch (err) {
        console.error('Service health check failed:', err);

        if (isMounted) {
          setError('Unable to fetch service health.');
          setServices([]);
          setActiveServices(0);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchServiceHealth();

    const intervalId = setInterval(fetchServiceHealth, 5000);

    return () => {
      isMounted = false;
      clearInterval(intervalId);
    };
  }, []);

  return {
    services,
    activeServices,
    loading,
    error
  };
}

export default useServiceHealth;
