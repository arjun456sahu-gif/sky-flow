// src/components/GlobalApiLoader.jsx
"use client";

import { useEffect } from "react";
import NProgress from "nprogress";

export default function GlobalApiLoader() {
  useEffect(() => {
    // ⚡ 1. Asli 'fetch' ko save kar lo
    const originalFetch = window.fetch;

    // ⚡ 2. Apne naye 'fetch' se usko replace kar do
    window.fetch = async (...args) => {
      NProgress.start(); // API call shuru hote hi loader on

      try {
        const response = await originalFetch(...args); // Asli data laao
        return response;
      } finally {
        NProgress.done(); // Data aate hi loader off (100%)
      }
    };

    // Cleanup
    return () => {
      window.fetch = originalFetch;
    };
  }, []);

  return null; // Yeh screen par kuch render nahi karega, bas background mein kaam karega
}