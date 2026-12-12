import { useEffect, useState } from "react";
import { getLeetCodeStats } from "../services/portfolioApi";

export default function useLeetCode() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        setStats(await getLeetCodeStats());
      } catch (error) {
        console.error(
          "LeetCode stats error:",
          error
        );
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  return {
    stats,
    loading
  };
}