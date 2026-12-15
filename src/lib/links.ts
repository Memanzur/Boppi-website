export const SCAN_COMMAND = "npx @boppi/cli scan";
export const SCAN_VERSION = "v0.5.0";

export const LINKS = {
  github: "https://github.com/Memanzur/boppi-scan",
  npm: "https://www.npmjs.com/package/@boppi/cli",
  issues: "https://github.com/Memanzur/boppi-scan/issues",
  app: "https://app.boppi.io",
  beta: "https://beta.boppi.io",
  signup: "https://app.boppi.io/signup",
  extension: "https://chromewebstore.google.com/detail/pnfpbhjhmpfmkjdjpdbkapaibjmpmkld",
  earlyAccess: "mailto:boppii.ioo@gmail.com?subject=Boppi%20early%20access",
  email: "boppii.ioo@gmail.com",
  talk: "mailto:boppii.ioo@gmail.com?subject=Boppi%20for%20teams",
  contact: "mailto:boppii.ioo@gmail.com",
} as const;

// Bundled synthetic demo; publishing the website remains a separate decision.
export const BETA_DEMO = {
  path: "/demo",
  live: true,
  preview: "#beta-preview",
} as const;
