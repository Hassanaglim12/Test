import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.forestapp.simple',
  appName: 'Forest App',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
