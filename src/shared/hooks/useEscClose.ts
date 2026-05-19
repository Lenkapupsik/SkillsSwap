import { useEffect } from 'react';

type UseEscCloseProps = {
  isOpen: boolean;
  onClose?: () => void;
};

export const useEscClose = ({
  isOpen,
  onClose
}: UseEscCloseProps) => {
  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };

    window.addEventListener('keydown', handleEsc);

    return () => {
      window.removeEventListener(
        'keydown',
        handleEsc
      );
    };
  }, [isOpen, onClose]);
};
