import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        classes: resolve(__dirname, 'classes.html'),
        camps: resolve(__dirname, 'camps.html'),
        events: resolve(__dirname, 'events.html'),
        about: resolve(__dirname, 'about.html'),
        team: resolve(__dirname, 'team.html'),
        locations: resolve(__dirname, 'locations.html'),
        faqs: resolve(__dirname, 'faqs.html'),
        contact: resolve(__dirname, 'contact.html'),
        getStarted: resolve(__dirname, 'get-started.html'),
        lessons: resolve(__dirname, 'lessons.html'),
        myBookings: resolve(__dirname, 'my-bookings.html'),
        reactHome: resolve(__dirname, 'react-home.html')
      }
    }
  }
});
