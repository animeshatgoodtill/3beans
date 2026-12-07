// Public Hexclave settings for the live site. These are not secrets.
// Paste the project ID of your Hexclave cloud project here (dashboard URL: /projects/<id>).
// While this is empty, the live site loads no Hexclave code.
// `npm run dev` replaces this file on the fly with your local development project's values.
export const hexclaveEnv = {
  projectId: "",
  publishableClientKey: "", // only needed if the project requires one
  apiUrl: "",               // leave empty for https://api.hexclave.com
};
