import clsx from 'clsx';
import React, {
  useMemo,
  useRef,
  useState,
} from 'react';

import ImageGalleryLib from 'react-image-gallery';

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

const VISIBLE_THUMBS = 3;

export const ImageGallery: React.FC<
  ImageGalleryProps
> = ({
  items,
  containerClassName,
  onSlide,
}) => {
    const galleryRef = useRef<any>(null);

    const [currentIndex, setCurrentIndex] =
      useState(0);

    const galleryItems = useMemo(
      () =>
        items.map((item) => ({
          original: item.original,
          thumbnail:
            item.thumbnail || item.original,
          originalAlt: item.originalAlt,
          thumbnailAlt: item.thumbnailAlt,
        })),
      [items],
    );

    const total = galleryItems.length;

    if (!galleryItems.length) {
      return null;
    }

    const handleSlide = (index: number) => {
      setCurrentIndex(index);

      onSlide?.(index);
    };

    const renderThumbInner = (
      item: GalleryItem,
    ) => {
      const index = galleryItems.findIndex(
        (galleryItem) =>
          galleryItem.original === item.original,
      );

      const visibleEnd =
        currentIndex + VISIBLE_THUMBS - 1;

      const isLastVisible =
        index === visibleEnd;

      const overlayCount = Math.max(
        total - currentIndex - 2,
        0,
      );

      const showOverlay =
        isLastVisible && overlayCount > 0;

      return (
        <div className={styles.thumbWrapper}>
          <img
            src={item.thumbnail || item.original}
            alt={
              item.thumbnailAlt ||
              item.originalAlt ||
              `Миниатюра ${index + 1}`
            }
            className={styles.thumbImg}
          />

          {showOverlay && (
            <div className={styles.thumbOverlay}>
              <span
                className={
                  styles.thumbOverlayText
                }
              >
                +{overlayCount}
              </span>
            </div>
          )}
        </div>
      );
    };

    return (
      <div
        className={clsx(
          styles.galleryContainer,
          containerClassName,
        )}
      >
        <ImageGalleryLib
          ref={galleryRef}
          items={galleryItems}
          onSlide={handleSlide}
          additionalClass="custom-image-gallery"
          showPlayButton={false}
          showFullscreenButton={false}
          showBullets={false}
          showIndex={false}
          showNav
          infinite={false}
          lazyLoad
          slideDuration={350}
          thumbnailPosition="right"
          startIndex={0}
          renderThumbInner={renderThumbInner}
          renderLeftNav={(
            onClick,
            disabled,
          ) => (
            <button
              type="button"
              className={clsx(
                styles.navButton,
                styles.navLeft,
              )}
              onClick={onClick}
              disabled={disabled}
              aria-label="Previous image"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M10 12L6 8L10 4"
                  stroke="#69735D"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}
          renderRightNav={(
            onClick,
            disabled,
          ) => (
            <button
              type="button"
              className={clsx(
                styles.navButton,
                styles.navRight,
              )}
              onClick={onClick}
              disabled={disabled}
              aria-label="Next image"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M6 12L10 8L6 4"
                  stroke="#69735D"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}
        />
      </div>
    );
  };

export default ImageGallery;