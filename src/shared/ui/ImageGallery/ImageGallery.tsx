import React, { useState, useRef } from 'react';
import clsx from 'clsx';
import styles from './ImageGallery.module.css';

export interface GalleryItem {
  original: string;
  thumbnail?: string;
  originalAlt?: string;
  thumbnailAlt?: string;
}

export interface ImageGalleryProps {
  items: GalleryItem[];
  containerClassName?: string;
  onSlide?: (index: number) => void;
}

export const ImageGallery: React.FC<ImageGalleryProps> = ({
  items,
  containerClassName,
  onSlide,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [thumbPage, setThumbPage] = useState(0);
  const itemsPerPage = 3;
  const thumbContainerRef = useRef<HTMLDivElement>(null);

  if (!items.length) return null;

  const totalPages = Math.ceil(items.length / itemsPerPage);
  const startIdx = thumbPage * itemsPerPage;
  const visibleThumbs = items.slice(startIdx, startIdx + itemsPerPage);
  const remainingCount = items.length - (startIdx + itemsPerPage);

  const handlePrevSlide = () => {
    const newIndex = currentIndex === 0 ? items.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
    const newPage = Math.floor(newIndex / itemsPerPage);
    if (newPage !== thumbPage) setThumbPage(newPage);
    onSlide?.(newIndex);
  };

  const handleNextSlide = () => {
    const newIndex = currentIndex === items.length - 1 ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
    const newPage = Math.floor(newIndex / itemsPerPage);
    if (newPage !== thumbPage) setThumbPage(newPage);
    onSlide?.(newIndex);
  };

  const handleThumbClick = (index: number) => {
    setCurrentIndex(index);
    const newPage = Math.floor(index / itemsPerPage);
    if (newPage !== thumbPage) setThumbPage(newPage);
    onSlide?.(index);
  };

  const goNextThumbPage = () => {
    if (thumbPage + 1 < totalPages) {
      const newPage = thumbPage + 1;
      setThumbPage(newPage);
      const newIndex = newPage * itemsPerPage;
      setCurrentIndex(newIndex);
      onSlide?.(newIndex);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') handlePrevSlide();
    if (e.key === 'ArrowRight') handleNextSlide();
  };

  const currentItem = items[currentIndex];

  return (
    <div className={clsx(styles.galleryContainer, containerClassName)} onKeyDown={handleKeyDown}>
      <div className={styles.sliderWrapper}>
        <div className={styles.mainImageWrapper}>
          <img
            src={currentItem.original}
            alt={currentItem.originalAlt || `Изображение ${currentIndex + 1}`}
            className={styles.mainImage}
          />
          <button
            className={clsx(styles.navButton, styles.navLeft)}
            onClick={handlePrevSlide}
            aria-label="Предыдущее изображение"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M10 12L6 8L10 4" stroke="#69735D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            className={clsx(styles.navButton, styles.navRight)}
            onClick={handleNextSlide}
            aria-label="Следующее изображение"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M6 12L10 8L6 4" stroke="#69735D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <div className={styles.thumbnailVerticalWrapper}>
        <div className={styles.thumbnailContainerVertical} ref={thumbContainerRef} role="region" aria-label="Миниатюры">
          {visibleThumbs.map((item, idx) => {
            const globalIdx = startIdx + idx;
            const isLastVisible = idx === visibleThumbs.length - 1;
            const thumbUrl = item.thumbnail || item.original;
            const isActive = globalIdx === currentIndex;

            // Обычная миниатюра
            if (!(isLastVisible && remainingCount > 0)) {
              return (
                <div
                  key={globalIdx}
                  className={clsx(styles.thumbnailVertical, { [styles.activeVertical]: isActive })}
                  onClick={() => handleThumbClick(globalIdx)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Перейти к изображению ${globalIdx + 1}`}
                  aria-current={isActive ? 'true' : undefined}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleThumbClick(globalIdx);
                    }
                  }}
                >
                  <img src={thumbUrl} alt={item.thumbnailAlt || item.originalAlt || `Миниатюра ${globalIdx + 1}`} />
                </div>
              );
            }

            // Последняя миниатюра с +N (картинка + оверлей)
            return (
              <div
                key={`more-${thumbPage}`}
                className={clsx(styles.thumbnailVertical, styles.moreThumbnailVertical)}
                onClick={goNextThumbPage}
                role="button"
                tabIndex={0}
                aria-label={`Показать следующие ${remainingCount} изображений`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    goNextThumbPage();
                  }
                }}
              >
                <img src={thumbUrl} alt={item.thumbnailAlt || item.originalAlt || `Миниатюра ${globalIdx + 1}`} />
                <div className={styles.moreOverlayVertical}>
                  <span className={styles.moreTextVertical}>+{remainingCount}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ImageGallery;