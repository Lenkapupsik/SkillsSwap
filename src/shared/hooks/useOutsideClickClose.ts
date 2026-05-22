import { useEffect } from 'react';

type UseOutsideClickClose = {
  isOpen: boolean;
  onChange?: (newValue: boolean) => void;
  onClose?: () => void;
  rootRef: React.RefObject<HTMLDivElement>;
};

export const useOutsideClickClose = ({
  isOpen,
  rootRef,
  onClose,
  onChange
}: UseOutsideClickClose) => {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (isOpen) {
        const { target } = event;
        if (target instanceof Node && !rootRef.current?.contains(target)) {
          onClose?.();
          onChange?.(false);
        }
      } else {
        return;
      }
    };

    if (isOpen) {
      window.addEventListener('mousedown', handleClick);
    } else {
      window.removeEventListener('mousedown', handleClick);
    }

    return () => {
      window.removeEventListener('mousedown', handleClick);
    };
  }, [onClose, onChange, isOpen, rootRef]);
};
