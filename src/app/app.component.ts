import { Component } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import { Keyboard } from '@capacitor/keyboard';
import { IonApp, IonRouterOutlet } from '@ionic/angular';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent {
  constructor() {
    const platform = Capacitor.getPlatform();
    if (platform === 'ios') this.watchNativeKeyboard();
    if (platform === 'web') this.watchWebKeyboard();
    // Android app: the system shrinks the page itself, nothing to do
  }

  /** Saves the keyboard height in a CSS variable, global.scss uses it as bottom space. */
  private setKeyboardHeight(height: number) {
    document.documentElement.style.setProperty('--app-keyboard-height', `${height}px`);
  }

  /** iOS app: the Keyboard plugin tells us the exact keyboard height. */
  private watchNativeKeyboard() {
    Keyboard.addListener('keyboardWillShow', (info) => this.setKeyboardHeight(info.keyboardHeight));
    Keyboard.addListener('keyboardWillHide', () => this.setKeyboardHeight(0));
  }

  /**
   * PWA: there is no plugin, so keyboard height = full page height - visible height.
   * visualViewport is the part of the screen that is really visible.
   */
  private watchWebKeyboard() {
    const vv = window.visualViewport;
    if (!vv) return;

    vv.addEventListener('resize', () => {
      const keyboard = document.documentElement.clientHeight - vv.height * vv.scale;
      // < 80px is not a keyboard (e.g. Safari toolbar changes), ignore it
      this.setKeyboardHeight(keyboard > 80 ? keyboard : 0);
    });

    // iOS bug: after the keyboard closes the page can stay shifted up. Put it back.
    window.addEventListener('focusout', () => setTimeout(() => window.scrollTo(0, 0), 50));
  }
}
