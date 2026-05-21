import { type ReactNode, useRef } from 'react';

import clsx from 'clsx';

import styles from './Modal.module.css';

import { useEscClose } from '../../hooks/useEscClose';
import { useOutsideClickClose } from '../../hooks/useOutsideClickClose';

import { Overlay } from '../Overlay/Overlay';

type ModalPosition =
  | 'center'
  | 'topRight'
  | 'topLeft';

type ModalProps = {
  children: ReactNode;
  isOpen: boolean;
  onClose?: () => void;

  closeOnOverlay?: boolean;
  closeOnEsc?: boolean;

  withOverlay?: boolean;

  position?: ModalPosition;
  bordered?: boolean;

  className?: string;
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

  className
}: ModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEscClose({
    isOpen: isOpen && closeOnEsc,
    onClose
  });

  useOutsideClickClose({
    isOpen: isOpen && closeOnOverlay,
    rootRef: modalRef,
    onClose,
    onChange: () => {}
  });

  if (!isOpen) {
    return null;
  }

  return (
    <>
      {withOverlay && (
        <Overlay onClick={onClose} />
      )}

      <div
        className={clsx(
          styles.wrapper,
          styles[position],
          className
        )}
      >
        <div
          ref={modalRef}
          className={clsx(
            styles.modal,
            bordered && styles.bordered
          )}
        >
          <div className={styles.content}>
            {children}
          </div>
        </div>
      </div>
    </>
  );
}
