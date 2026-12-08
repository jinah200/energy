import React from 'react';

interface ResourceIconProps {
  id: string;
  className?: string;
}

export const ResourceIcon: React.FC<ResourceIconProps> = ({ id, className = 'w-10 h-10' }) => {
  switch (id) {
    case 'pet-bottle':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="20" y="5" width="8" height="4" rx="1.5" fill="#0284C7" />
          <path
            d="M21 9h6l1.5 4.5c2.2 1.2 3.5 3.4 3.5 6v20a3.5 3.5 0 0 1-3.5 3.5h-9A3.5 3.5 0 0 1 16 39.5v-20c0-2.6 1.3-4.8 3.5-6L21 9Z"
            fill="#E0F2FE"
            stroke="#0284C7"
            strokeWidth="2.2"
          />
          <rect x="16" y="21" width="16" height="9" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.6" />
          <path d="M20 25.5h8" stroke="#0369A1" strokeWidth="2" strokeLinecap="round" />
          <path d="M19 35h10" stroke="#7DD3FC" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'glass-bottle':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="20.5" y="5" width="7" height="3.5" rx="1" fill="#0F766E" />
          <path
            d="M21.5 8.5h5v7.5c3.2 1.5 5 4.3 5 8v15.5a3.5 3.5 0 0 1-3.5 3.5h-8a3.5 3.5 0 0 1-3.5-3.5V24c0-3.7 1.8-6.5 5-8V8.5Z"
            fill="#CCFBF1"
            stroke="#0D9488"
            strokeWidth="2.2"
          />
          <path d="M20.5 23v13" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="26" cy="30" r="3" fill="#99F6E4" stroke="#0F766E" strokeWidth="1.5" />
        </svg>
      );
    case 'paper-carton':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M15 15l9-8 9 8v26H15V15Z" fill="#ECFDF5" stroke="#059669" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M15 15h18" stroke="#059669" strokeWidth="2" />
          <path d="M24 7v8" stroke="#059669" strokeWidth="1.8" />
          <rect x="19" y="21" width="10" height="12" rx="1.5" fill="#A7F3D0" stroke="#047857" strokeWidth="1.6" />
          <path d="M21.5 27l2 2 3.5-4" stroke="#065F46" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'metal-can':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <ellipse cx="24" cy="11" rx="10" ry="3.5" fill="#E2E8F0" stroke="#475569" strokeWidth="2.2" />
          <path
            d="M14 11v26c0 1.9 4.5 3.5 10 3.5s10-1.6 10-3.5V11"
            fill="#F1F5F9"
            stroke="#475569"
            strokeWidth="2.2"
          />
          <path d="M14 20c3 1.4 17 1.4 20 0" stroke="#94A3B8" strokeWidth="1.8" />
          <path d="M14 29c3 1.4 17 1.4 20 0" stroke="#94A3B8" strokeWidth="1.8" />
          <circle cx="24" cy="11" r="1.8" fill="#475569" />
        </svg>
      );
    case 'plastic-container':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="19" y="6" width="10" height="5" rx="1.5" fill="#2563EB" />
          <path
            d="M16 14a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3l2 4v20a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V18l2-4Z"
            fill="#DBEAFE"
            stroke="#2563EB"
            strokeWidth="2.2"
          />
          <path d="M31 19h4a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-3" stroke="#2563EB" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="18" y="21" width="10" height="11" rx="2" fill="#93C5FD" />
        </svg>
      );
    case 'styrofoam':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M9 17l15-7 15 7v17l-15 7-15-7V17Z" fill="#ECFEFF" stroke="#0891B2" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M9 17l15 7 15-7" stroke="#0891B2" strokeWidth="2" strokeLinejoin="round" />
          <path d="M24 24v17" stroke="#0891B2" strokeWidth="2" />
          <circle cx="16" cy="27" r="1.4" fill="#06B6D4" />
          <circle cx="19" cy="31" r="1.4" fill="#06B6D4" />
          <circle cx="31" cy="28" r="1.4" fill="#06B6D4" />
        </svg>
      );
    case 'vinyl-film':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 14V10a3 3 0 0 1 3-3h1.5v7M32 14V10a3 3 0 0 0-3-3h-1.5v7"
            stroke="#7C3AED"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M12 14h24l2 25a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3l2-25Z"
            fill="#F3E8FF"
            stroke="#7C3AED"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M18 24c2.5-2 9.5-2 12 0M17 31c3-2 11-2 14 0" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'water-rain':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M24 8c0 0-12 13.2-12 22a12 12 0 1 0 24 0c0-8.8-12-22-12-22Z"
            fill="#E0F2FE"
            stroke="#0369A1"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M18 30a6 6 0 0 0 6 6" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="29" cy="28" r="1.8" fill="#38BDF8" />
        </svg>
      );
    case 'sharing-reuse':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M17 10l7 3 7-3 7 6-4 6-3-2v18H17V20l-3 2-4-6 7-6Z"
            fill="#FEF3C7"
            stroke="#D97706"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M21 25l3 3 5-5" stroke="#B45309" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'food-oil-resource':
    default:
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="15" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.2" />
          <path
            d="M24 14c-4.5 4.2-6 8.5-3 13 2.3 3.4 7.7 3.4 9.5-.5 1.8-3.8-.5-8.7-6.5-12.5Z"
            fill="#FDE68A"
            stroke="#B45309"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M24 30v5" stroke="#B45309" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
  }
};
