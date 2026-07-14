// Intentional failure: tries to connect to backend before it's ready
const API_URL = process.env.API_URL; // Missing!

export default function Home() {
  // This will fail because API_URL is not set
  fetch(`${API_URL}/api/data`).catch(() => {
    throw new Error('Backend not available - intentional failure for healing test');
  });
  
  return <h1>Intentional Failure Test</h1>;
}
