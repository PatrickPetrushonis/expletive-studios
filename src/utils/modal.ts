import * as tingleModule from 'tingle.js';

type ModalInstance = {
  open: () => void;
  setContent: (content: string) => void;
};

type ModalConstructor = new (options: object) => ModalInstance;

type TingleLibrary = {
  modal?: ModalConstructor;
  default?: { modal?: ModalConstructor };
};

// Opens a modal showing the markup of the hidden element with the same id.
export const openModal = (id: string) => {
  const library = tingleModule as unknown as TingleLibrary;
  const Modal = library.modal ?? library.default?.modal;

  if (!Modal) return;

  const modal = new Modal({});

  modal.open();

  const content = document.querySelector(`[data-modal-content="${id}"]`);

  modal.setContent(
    content ? content.innerHTML : '<h2 class="text-center text-upper">Unable to load content</h2>',
  );
};
