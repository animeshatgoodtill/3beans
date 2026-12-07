// Public Hexclave settings for the live site. These are not secrets.
// Project ID of the Hexclave cloud project "3Beans".
// Clear projectId to switch Hexclave off on the live site.
// `npm run dev` replaces this file on the fly with your local development project's values.
export const hexclaveEnv = {
  projectId: "43f34f62-9a71-4c07-9e39-8e5345521ca0", // Hexclave cloud project "3Beans"
  publishableClientKey: "", // only needed if the project requires one
  apiUrl: "",               // leave empty for https://api.hexclave.com
};
