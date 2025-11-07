export const uid = () =>
  Math.random().toString(36).slice(2) + Date.now().toString(36);

export const todayISO = () => new Date().toISOString();

export const fmtDate = (iso: string) => new Date(iso).toLocaleString();