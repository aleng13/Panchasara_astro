import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';

// 1. Import the astro-icon integration
import icon from 'astro-icon';

export default defineConfig({
  integrations: [
    tailwind(), 
    react(),
    
    // 2. Add the icon integration here
    icon({
      // This is the crucial part.
      // It tells astro-icon to include the entire 'heroicons' set.
      include: {
        heroicons: ['*'], // The '*' includes all icons from the set
      },
    }),
  ],
});