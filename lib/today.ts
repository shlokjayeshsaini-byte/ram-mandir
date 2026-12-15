/** Nairobi date when the page was built or refreshed. The browser corrects it. */
export const builtOn = () => new Date(Date.now() + 3 * 3_600_000).toISOString().slice(0, 10);
