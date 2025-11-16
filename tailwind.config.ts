import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "C:\Users\dell\OneDrive\Desktop\my-ai-assistant-site\src\app.{js,ts,jsx,tsx,mdx}",
    "C:\Users\dell\OneDrive\Desktop\my-ai-assistant-site\components.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#00C4B4',
        secondary: '#6B46C1',
        accent: '#F7FAFC',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;