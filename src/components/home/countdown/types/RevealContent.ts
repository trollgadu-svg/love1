export interface RevealContent {
  /** Badge text above title */
  badge?: string;
  /** Main heading (e.g. "Happy Anniversary") */
  title: string;
  /** Optional subtitle */
  subtitle?: string;
  /** Couple names (e.g. "Rahul ❤️ Anusha") */
  coupleNames?: string;
  /** Photo URL */
  photo?: string;
  /** Photo alt text */
  photoAlt?: string;
  /** Personal message - each string is a paragraph */
  message?: string[];
  /** Signature text at end */
  signature?: string;
  /** Love letter content */
  letter?: {
    subject?: string;
    content: string;
    signature?: string;
    author?: string;
  };
  /** Optional memory cards */
  memoryCards?: MemoryCard[];
  /** Which reveal action buttons should appear */
  buttons?: {
    share?: boolean;
    download?: boolean;
    replay?: boolean;
  };
  /** Theme customization */
  theme?: {
    primaryColor?: string;
    accentColor?: string;
  };
}

export interface MemoryCard {
  type: "gallery" | "video" | "voice" | "timeline" | "wishes";
  label: string;
  icon?: string;
  count?: number;
  onClick?: () => void;
}

export interface RevealContentState {
  isPhotoVisible: boolean;
  isBadgeVisible: boolean;
  isTitleVisible: boolean;
  isNamesVisible: boolean;
  isMessageVisible: boolean;
  isSignatureVisible: boolean;
  isLetterVisible: boolean;
  isLetterOpen: boolean;
  areMemoryCardsVisible: boolean;
  areButtonsVisible: boolean;
}
