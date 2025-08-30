// components/cookies/CookieBanner.tsx
"use client";

import { useEffect, useState } from "react";

const LS_KEY = "cookie-consent:v1"; // cambia versión si modificas el banner

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const v = localStorage.getItem(LS_KEY);
      if (!v) setVisible(true);
    } catch {
      // si localStorage no está disponible, mostramos banner igualmente
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const accept = () => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify({ consent: "accepted", at: Date.now() }));
    } finally {
      setVisible(false);
    }
  };

  const reject = () => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify({ consent: "rejected", at: Date.now() }));
    } finally {
      setVisible(false);
    }
  };

  return (
    <div className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
      <div className="w-full max-w-3xl rounded-xl border bg-white p-4 shadow-lg">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3">
            <span className="mt-0.5">🍪</span>
            <div>
              <div className="font-semibold">Utilizamos cookies</div>
              <p className="text-sm text-gray-600">
                Este sitio utiliza cookies para mejorar tu experiencia. Puedes leer más en nuestra{" "}
                <a href="/legal/cookies" className="text-blue-600 hover:underline">Política de Cookies</a>.
              </p>
            </div>
          </div>
          <div className="flex gap-2 justify-end">
            <button onClick={reject} className="rounded-md border px-3 py-1.5 text-sm">
              Rechazar
            </button>
            <button
              onClick={accept}
              className="rounded-md bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              Aceptar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
