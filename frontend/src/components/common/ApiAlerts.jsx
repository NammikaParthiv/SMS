import { useEffect, useState } from "react";

const ApiAlerts = () => {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const showAlert = (event) => {
      const id = `${Date.now()}-${Math.random()}`;
      const message = event.detail?.message || "Something went wrong. Please try again.";
      setAlerts((current) => current.some((alert) => alert.message === message)
        ? current
        : [...current.slice(-2), { id, message }]);
      window.setTimeout(() => {
        setAlerts((current) => current.filter((alert) => alert.id !== id));
      }, 6000);
    };

    window.addEventListener("sms-api-error", showAlert);
    return () => window.removeEventListener("sms-api-error", showAlert);
  }, []);

  if (!alerts.length) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center gap-3 p-4" aria-live="assertive">
      {alerts.map((alert) => (
        <div key={alert.id} role="alert" className="pointer-events-auto relative w-full max-w-sm rounded-2xl border border-rose-300 bg-rose-50 p-4 pr-12 text-sm font-bold text-rose-900 shadow-2xl">
          <span className="block text-[10px] uppercase tracking-widest text-rose-600">Request failed</span>
          <span>{alert.message}</span>
          <button
            type="button"
            className="absolute top-2 right-2 h-9 w-9 rounded-xl text-lg text-rose-700 hover:bg-rose-100"
            aria-label="Dismiss error"
            onClick={() => setAlerts((current) => current.filter((item) => item.id !== alert.id))}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
};

export default ApiAlerts;
