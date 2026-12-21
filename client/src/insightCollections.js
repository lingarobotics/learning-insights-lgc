const collections = new Map();

async function fetchInsightCollection(name) {
  const res = await fetch(`/api/insights/${name}`);

  let data;
  try {
    data = await res.json();
  } catch {
    const contentType = res.headers.get("content-type") || "unknown content type";
    throw new Error(
      `The insights API returned ${contentType} instead of JSON (HTTP ${res.status}).`
    );
  }

  if (!res.ok) {
    throw new Error(data.error || `The insights API failed (HTTP ${res.status}).`);
  }

  if (!Array.isArray(data)) {
    throw new Error("The insights API returned an unexpected response.");
  }

  return data;
}

// Shares one request per dimension for the session; failures are evicted so a retry refetches.
export function loadInsightCollection(name) {
  if (!collections.has(name)) {
    const request = fetchInsightCollection(name).catch((error) => {
      collections.delete(name);
      throw error;
    });
    collections.set(name, request);
  }

  return collections.get(name);
}
