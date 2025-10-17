import { useCallback, useEffect, useState } from "react";
import { API_URL } from "../constants/api";

export const useSettings = (userId) => {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    try {
      const url = `${API_URL}/settings/${userId}`;
      console.log("[FE] GET", url);
      const res = await fetch(url);
      console.log("[FE] RES", res.status, res.statusText, "ct=", res.headers.get("content-type"));
      const data = res.ok ? await res.json() : null;
      setSettings(data);
    } catch {
      setSettings(null);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    load();
  }, [load]);

  const save = async (partial) => {
    const body = { ...settings, ...partial };
    const url = `${API_URL}/settings/${userId}`;
    console.log("[FE] PUT", url, body);
    const res = await fetch(url, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    console.log("[FE] RES", res.status, res.statusText, "ct=", res.headers.get("content-type"));
    if (res.ok) {
      const saved = await res.json();
      setSettings(saved);
    }
  };

  return { settings, loading, load, save };
};


