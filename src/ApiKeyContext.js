import React, { createContext, useContext, useState } from 'react';

const ApiKeyContext = createContext({ apiKey: '', setApiKey: () => {} });

export function ApiKeyProvider({ children }) {
  const [apiKey, setApiKey] = useState(localStorage.getItem('vb_api_key') || '');

  const updateKey = (k) => {
    localStorage.setItem('vb_api_key', k);
    setApiKey(k);
  };

  return (
    <ApiKeyContext.Provider value={{ apiKey, setApiKey: updateKey }}>
      {children}
    </ApiKeyContext.Provider>
  );
}

export function useApiKey() {
  return useContext(ApiKeyContext);
}

export function callClaude(apiKey, body) {
  return fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
      'x-api-key': apiKey,
    },
    body: JSON.stringify({ ...body, max_tokens: body.max_tokens || 1000 }),
  });
}
