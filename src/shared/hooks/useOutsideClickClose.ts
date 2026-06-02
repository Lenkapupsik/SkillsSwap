import { useEffect } from 'react';

type UseOutsideClickClose = {
  isOpen: boolean;
  onClose: () => void;
  rootRef: React.RefObject<HTMLElement>;
};

export const useOutsideClickClose = ({
  isOpen,
  rootRef,
  onClose
}: UseOutsideClickClose) => {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (isOpen) {
        const { target } = event;
        if (target instanceof Node && !rootRef.current?.contains(target)) {
          onClose();
        }
      }
    };

    if (isOpen && rootRef.current) {
      window.addEventListener('mousedown', handleClick);
    }

    return () => {
      window.removeEventListener('mousedown', handleClick);
    };
  }, [onClose, isOpen, rootRef]);
};
