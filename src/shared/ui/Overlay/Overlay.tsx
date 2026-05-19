import styles from './Overlay.module.css';

type OverlayProps = {
  onClick?: () => void;
};

export function Overlay({
  onClick
}: OverlayProps) {
  return (
    <div
      className={styles.overlay}
      onClick={onClick}
    />
  );
}
