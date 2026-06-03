import { useEffect } from 'react';

type UseOutsideClickClose = {
  isOpen: boolean;
  onClose: () => void;
  rootRef: React.RefObject<Element | null>;
};

export const useOutsideClickClose = ({
  isOpen,
  rootRef,
  onClose,
}: UseOutsideClickClose) => {
  useEffect(() => {
    const element = rootRef.current;

    if (!isOpen || !element) {
      return;
    }

    const handleClick = (event: MouseEvent) => {
      const target = event.target;

      if (target instanceof Node && !element.contains(target)) {
        onClose();
      }
    };

    window.addEventListener('mousedown', handleClick);

    return () => {
      window.removeEventListener('mousedown', handleClick);
    };
  }, [isOpen, onClose, rootRef]);
};
