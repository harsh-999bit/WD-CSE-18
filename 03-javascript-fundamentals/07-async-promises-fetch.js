/**
 * 07 - Promises, Async/Await, Fetch API & Error Handling
 */

export async function fetchJsonWithErrorHandling(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Fetch failed:", error.message);
    throw error;
  }
}

export function wait(ms = 300) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
