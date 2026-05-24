import React from 'react'
import clsx from 'clsx'
import styles from './Notification.module.css'

/** SVG иконка уведомления по умолчанию (лампочка) */
const DefaultIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M6.09 14.998C5.70066 14.118 5.49969 13.1663 5.5 12.204C5.5 8.49905 8.41 5.49805 12 5.49805C15.59 5.49805 18.5 8.50005 18.5 12.204C18.5003 13.1663 18.2993 14.118 17.91 14.998M12 1.99805V2.99805M22 11.998H21M3 11.998H2M19.07 4.92705L18.363 5.63405M5.637 5.63505L4.93 4.92805M14.517 19.305C15.527 18.978 15.933 18.053 16.047 17.123C16.081 16.845 15.852 16.614 15.572 16.614H8.477C8.40862 16.613 8.3408 16.6264 8.278 16.6535C8.21521 16.6806 8.15888 16.7207 8.11275 16.7712C8.06662 16.8216 8.03173 16.8813 8.0104 16.9463C7.98906 17.0113 7.98177 17.08 7.989 17.148C8.101 18.076 8.383 18.754 9.453 19.304M14.517 19.305L9.453 19.304M14.517 19.305C14.396 21.25 13.834 22.02 12.007 21.998C10.053 22.034 9.603 21.081 9.453 19.304" stroke="#253017" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

/** SVG иконка закрытия (крестик) */
const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M16.7438 8.28754L8.25847 16.7728C7.96856 17.0627 7.48772 17.0627 7.19781 16.7728C6.9079 16.4829 6.9079 16.0021 7.19781 15.7122L15.6831 7.22688C15.973 6.93697 16.4538 6.93697 16.7438 7.22688C17.0337 7.51679 17.0337 7.99763 16.7438 8.28754Z" fill="#253017"/>
    <path d="M16.7438 16.7728C16.4538 17.0627 15.973 17.0627 15.6831 16.7728L7.19781 8.28755C6.9079 7.99763 6.9079 7.5168 7.19781 7.22689C7.48772 6.93697 7.96856 6.93697 8.25847 7.22689L16.7438 15.7122C17.0337 16.0021 17.0337 16.4829 16.7438 16.7728Z" fill="#253017"/>
  </svg>
)

/**
 * Переиспользуемый компонент уведомления.
 * Используется на главной странице и в личном кабинете.
 */
interface NotificationProps {
  text: string
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void
  onClose?: (event: React.MouseEvent<HTMLButtonElement>) => void
  icon?: React.ReactNode
  className?: string
}

export const Notification = ({ text, onClick, onClose, icon = <DefaultIcon />, className }: NotificationProps) => {
  return (
    <div className={clsx(styles.notification, className)}>
      <div className={styles.icon}>
        {icon}
      </div>

      <span className={styles.text}>{text}</span>

      {onClose && (
        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Закрыть уведомление"
        >
          <CloseIcon />
        </button>
      )}

      {onClick && (
        <button
          type="button"
          className={styles.goButton}
          onClick={(e) => {
            e.stopPropagation()
            onClick(e)
          }}
          aria-label="Перейти"
        >
          Перейти
        </button>
      )}
    </div>
  )
}

export default Notification