// Production declares window.Wingify in hooks/useVwoVariationSync, which nothing here imports; afterVwoSettles, which
// tsc reaches through the account's types, uses it. Same declaration, so tsc sees what production's whole-project
// check sees. TODO(team-conventions): belongs in the starter.
export {};
declare global {
  interface Window {
    Wingify?: unknown[];
  }
}
