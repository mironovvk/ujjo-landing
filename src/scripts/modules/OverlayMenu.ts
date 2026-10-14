class OverlayMenu {
  selectors = {
    root: '[data-js-overlay-menu]',
    dialog: '[data-js-overlay-menu-dialog]',
    burgerButton: '[data-js-overlay-menu-burger-button]',
    closeButton: '[data-js-overlay-menu-close]',
  };

  dialogElement: HTMLDialogElement;
  burgerButtonElement: HTMLButtonElement;
  closeButtonElement: HTMLButtonElement;

  constructor() {
    const rootElement = document.querySelector<HTMLElement>(this.selectors.root);

    if (!rootElement) {
      throw new Error('Overlay menu root element was not found');
    }

    const dialogElement = rootElement.querySelector<HTMLDialogElement>(this.selectors.dialog);
    const burgerButtonElement = rootElement.querySelector<HTMLButtonElement>(
      this.selectors.burgerButton,
    );
    const closeButtonElement = rootElement.querySelector<HTMLButtonElement>(
      this.selectors.closeButton,
    );

    if (!dialogElement || !burgerButtonElement || !closeButtonElement) {
      throw new Error('Overlay menu is missing a required element');
    }

    this.dialogElement = dialogElement;
    this.burgerButtonElement = burgerButtonElement;
    this.closeButtonElement = closeButtonElement;

    this.bindEvents();
  }

  onBurgerButtonClick = () => {
    if (this.dialogElement.open) {
      this.closeMenu();
      return;
    }

    this.dialogElement.showModal();
    this.setMenuState(true);
  };

  onCloseButtonClick = () => {
    this.closeMenu();
  };

  onDialogClick = (event: MouseEvent) => {
    const target = event.target;

    if (target === this.dialogElement || (target instanceof Element && target.closest('a'))) {
      this.closeMenu();
    }
  };

  onDialogClose = () => {
    this.setMenuState(false);
  };

  onDialogCancel = (event: Event) => {
    event.preventDefault();
    this.closeMenu();
  };

  bindEvents() {
    this.burgerButtonElement.addEventListener('click', this.onBurgerButtonClick);
    this.closeButtonElement.addEventListener('click', this.onCloseButtonClick);
    this.dialogElement.addEventListener('click', this.onDialogClick);
    this.dialogElement.addEventListener('close', this.onDialogClose);
    this.dialogElement.addEventListener('cancel', this.onDialogCancel);
  }

  closeMenu() {
    if (this.dialogElement.open) {
      this.dialogElement.close();
    }

    this.setMenuState(false);
  }

  setMenuState(isOpen: boolean) {
    this.burgerButtonElement.classList.toggle('is-active', isOpen);
    this.burgerButtonElement.setAttribute('aria-expanded', String(isOpen));
    this.burgerButtonElement.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation menu' : 'Open navigation menu',
    );
    document.documentElement.classList.toggle('is-lock', isOpen);
  }
}

export default OverlayMenu;
