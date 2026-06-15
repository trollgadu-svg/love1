"use client";

import { useEffect, useState } from "react";

import {
  getAdminStats
} from "../services/adminService";

export default function useAdminStats(
  pollInterval = 5000
) {

  const [stats, setStats] =
    useState<any>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<any>(null);

  useEffect(() => {

    let pollingId: number;

    const fetchStats = async () => {

      try {

        const response =
          await getAdminStats();

        setStats(response.data);

        setLoading(false);

      } catch (err) {

        setError(err);

        setLoading(false);
      }
    };

    // Initial fetch
    fetchStats();

    // Polling
    pollingId = window.setInterval(
      fetchStats,
      pollInterval
    );

    return () => {
      clearInterval(pollingId);
    };

  }, [pollInterval]);

  return {
    stats,
    loading,
    error,
  };
}