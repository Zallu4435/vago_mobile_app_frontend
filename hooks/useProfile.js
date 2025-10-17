import { useCallback, useEffect, useState } from "react";
import { API_URL } from "../constants/api";

export const useProfile = (userId) => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    try {
      const url = `${API_URL}/profile/${userId}`;
      console.log("[FE] GET", url);
      const res = await fetch(url);
      console.log("[FE] RES", res.status, res.statusText, "ct=", res.headers.get("content-type"));
      const data = res.ok ? await res.json() : null;
      setProfile(data);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => { load(); }, [load]);

  const save = async (partial) => {
    const body = { ...profile, ...partial };
    const url = `${API_URL}/profile/${userId}`;
    console.log("[FE] PUT", url, body);
    const res = await fetch(url, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    console.log("[FE] RES", res.status, res.statusText, "ct=", res.headers.get("content-type"));
    if (res.ok) {
      const saved = await res.json();
      setProfile(saved);
    }
  };

  return { profile, loading, load, save };
};


