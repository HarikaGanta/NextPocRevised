import { type Config } from "tailwindcss";
 
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",      // all files in app folder
    "./components/**/*.{ts,tsx}", // if you have a components folder
    "./lib/**/*.{ts,tsx}",       // optional, if using lib folder
  ],
  theme: {
    extend: {
    },
  },
  plugins: [],
};
 
export default config;