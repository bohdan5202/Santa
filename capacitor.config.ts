import type { CapacitorConfig } from '@capacitor/cli';
import { KeyboardResize } from '@capacitor/keyboard';

const config: CapacitorConfig = {
  appId: 'com.santa.visits',
  appName: 'Santa Visits',
  webDir: 'www',
  plugins: {
    // iOS: do not resize the WebView, app.component.ts adds the space for the keyboard itself
    Keyboard: { resize: KeyboardResize.None },
  },
};

export default config;
