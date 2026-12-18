import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent {
  constructor() {
    this.watchKeyboard();
  }

  /**
   * iOS Safari does not shrink the page when the keyboard opens: the keyboard just
   * covers the bottom of the screen, so you cannot scroll to the fields/buttons under it.
   * visualViewport = the part of the screen that is really visible.
   * Keyboard height = full window height - visible height.
   * We save it in the CSS variable --app-keyboard-height (used in global.scss).
   */
  private watchKeyboard() {
    const vv = window.visualViewport;
    if (!vv) return;

    const update = () => {
      const keyboard = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
      // < 80px is not a keyboard (e.g. Safari toolbar changes), ignore it
      document.documentElement.style.setProperty('--app-keyboard-height', keyboard > 80 ? `${keyboard}px` : '0px');
    };

    vv.addEventListener('resize', update);
    vv.addEventListener('scroll', update);

    // iOS bug: after the keyboard closes the page can stay shifted up. Put it back.
    window.addEventListener('focusout', () => setTimeout(() => window.scrollTo(0, 0), 50));
  }
}
