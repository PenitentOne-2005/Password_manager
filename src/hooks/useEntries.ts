import { useState, useEffect, useRef, useCallback } from "react";
import type { Entry } from "../types";
import simulateServer from "./untils";

const STORAGE_KEY = "pw_manager_entries";

export const useEntries = () => {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const statusTimeout = useRef<number | null>(null);

  useEffect(() => {
    const loadEntries = async () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY) || "";
        if (!raw) return;
        const parsed = JSON.parse(raw);
        setEntries(Array.isArray(parsed) ? parsed : []);
      } catch (e) {
        console.error("Failed to parse entries", e);
      }
    };

    loadEntries();
  }, []);

  const persist = useCallback((list: Entry[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }, []);

  const setStatusWithTimeout = useCallback((msg: string | null) => {
    setStatus(msg);

    if (statusTimeout.current) clearTimeout(statusTimeout.current);

    if (msg) {
      statusTimeout.current = setTimeout(() => setStatus(null), 3000);
    }
  }, []);

  const addEntry = useCallback(
    async (entry: Entry) => {
      setLoading(true);
      setStatusWithTimeout("Отправляем на сервер...");
      const ok = await simulateServer();
      setLoading(false);

      if (ok) {
        setEntries((prev) => {
          const newList = [entry, ...prev];
          persist(newList);
          return newList;
        });
        setStatusWithTimeout("Успех — запись сохранена");
      } else {
        setStatusWithTimeout("Сервер отказал — запись не сохранена");
      }
    },
    [persist, setStatusWithTimeout]
  );

  const deleteEntry = useCallback(
    async (id: string) => {
      setLoading(true);
      setStatusWithTimeout("Удаляем на сервере...");
      const ok = await simulateServer();
      setLoading(false);

      if (ok) {
        setEntries((prev) => {
          const newList = prev.filter((e) => e.id !== id);
          persist(newList);
          return newList;
        });
        setStatusWithTimeout("Удалено");
      } else {
        setStatusWithTimeout("Сервер отклонил удаление");
      }
    },
    [persist, setStatusWithTimeout]
  );

  // Очистка тайм-аутов при размонтировании
  useEffect(() => {
    return () => {
      if (statusTimeout.current) clearTimeout(statusTimeout.current);
    };
  }, []);

  return { entries, addEntry, deleteEntry, status, loading, setStatus };
};
