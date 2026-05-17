/**
 * hooks/useDashboard.js - Custom hook for dashboard data fetching.
 */

import { useState, useEffect } from "react";
import { dashboardAPI } from "../api/client";

export function useDashboard() {
  const [data,      setData]      = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error,     setError]     = useState(null);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const { data: analytics } = await dashboardAPI.getAnalytics();
      setData(analytics);
    } catch (err) {
      setError("Failed to load analytics.");
      console.error("[Dashboard]", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  return { data, isLoading, error, refetch: fetchData };
}
