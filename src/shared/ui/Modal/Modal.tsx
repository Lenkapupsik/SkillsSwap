import { type ReactNode, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import FocusLock from 'react-focus-lock';

import clsx from 'clsx';

import styles from './Modal.module.css';

import { useEscClose } from '../../hooks/useEscClose';
import { useOutsideClickClose } from '../../hooks/useOutsideClickClose';

import { Overlay } from '../Overlay/Overlay';

type ModalPosition = 'center' | 'topRight' | 'topLeft';

type ModalProps = {
  children: ReactNode;
  isOpen: boolean;
  onClose: () => void;

  closeOnOverlay?: boolean;
  closeOnEsc?: boolean;

  withOverlay?: boolean;

  position?: ModalPosition;
  bordered?: boolean;

  wrapperClassName?: string;
  modalClassName?: string;
};

export function Modal({
  children,
  isOpen,
  onClose,

  closeOnOverlay = true,
  closeOnEsc = true,

  withOverlay = true,

  position = 'center',
  bordered = true,

  wrapperClassName,
  modalClassName,
}: ModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEscClose({
    isOpen: isOpen && closeOnEsc,
    onClose
  });

  useOutsideClickClose({
    isOpen: isOpen && closeOnOverlay,
    rootRef: modalRef,
    onClose
  });

  if (!isOpen) {
    return null;
  }

  return createPortal(
    <>
      {withOverlay && (
        <Overlay onClick={onClose} />
      )}

      <div className={clsx(styles.wrapper, styles[position], wrapperClassName)}>
        <FocusLock returnFocus>
          <div
            ref={modalRef}
            role='dialog'
            aria-modal='true'
            className={clsx(styles.modal, bordered && styles.bordered, modalClassName)}
          >
            <div className={styles.content}>{children}</div>
          </div>
        </FocusLock>
      </div>
    </>,
    document.body
  );
}
