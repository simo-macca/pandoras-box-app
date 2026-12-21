import React from 'react';

interface AppLogoProps {
  className?: string;
  size?: number;
  /** Empty by default: the app name is written next to the logo. */
  alt?: string;
}

export const AppLogo: React.FC<AppLogoProps> = ({
  className = 'h-9 w-9 sm:h-10 sm:w-10',
  size,
  alt = '',
}) => {
  return (
    <img
      src={`${import.meta.env.BASE_URL}favicon.svg`}
      alt={alt}
      width={size}
      height={size}
      className={`shrink-0 object-contain shadow-sm select-none ${className}`}
      loading="eager"
      decoding="async"
      draggable={false}
    />
  );
};
