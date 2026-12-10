// Ícones em SVG próprios (traço de 1,5px), sem biblioteca externa
const Icon = ({ children, size = 18, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    {...props}
  >
    {children}
  </svg>
);

export const PlusIcon = (props) => (
  <Icon {...props}><path d="M12 5v14M5 12h14" /></Icon>
);

export const MinusIcon = (props) => (
  <Icon {...props}><path d="M5 12h14" /></Icon>
);

export const OverviewIcon = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="2" />
    <ellipse cx="12" cy="12" rx="9" ry="4" />
  </Icon>
);

export const PlayIcon = (props) => (
  <Icon {...props}><path d="M8 5.5v13l10-6.5z" /></Icon>
);

export const PauseIcon = (props) => (
  <Icon {...props}><path d="M9 5.5v13M15 5.5v13" /></Icon>
);

export const OrbitIcon = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="8" strokeDasharray="2 2.6" />
    <circle cx="18.2" cy="7" r="1.6" fill="currentColor" stroke="none" />
  </Icon>
);

export const LabelIcon = (props) => (
  <Icon {...props}>
    <path d="M4 7h10M4 12h16M4 17h7" />
  </Icon>
);

export const ExpandIcon = (props) => (
  <Icon {...props}><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></Icon>
);

export const CollapseIcon = (props) => (
  <Icon {...props}><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" /></Icon>
);

export const KeyboardIcon = (props) => (
  <Icon {...props}>
    <rect x="3" y="6.5" width="18" height="11" rx="1.5" />
    <path d="M7 10.5h.01M11 10.5h.01M15 10.5h.01M8 14h8" />
  </Icon>
);

export const CloseIcon = (props) => (
  <Icon {...props}><path d="M6 6l12 12M18 6L6 18" /></Icon>
);

export const ChevronLeftIcon = (props) => (
  <Icon {...props}><path d="M14.5 6l-6 6 6 6" /></Icon>
);

export const ChevronRightIcon = (props) => (
  <Icon {...props}><path d="M9.5 6l6 6-6 6" /></Icon>
);

export const LocationIcon = (props) => (
  <Icon {...props}>
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
    <circle cx="12" cy="10" r="2.2" />
  </Icon>
);
