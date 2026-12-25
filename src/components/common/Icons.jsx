// Icons from the approved design. The coloured service icons take a `color` prop.

export function PrinterIcon({ color = 'currentColor', ...props }) {
  return (
    <svg viewBox="0 0 48 48" {...props}>
      <rect x="12" y="6" width="24" height="12" rx="2" fill={color} opacity=".55"/>
      <rect x="5" y="16" width="38" height="18" rx="5" fill={color}/>
      <rect x="13" y="28" width="22" height="14" rx="2" fill="#fff" stroke={color} strokeWidth="3"/>
      <circle cx="37" cy="23" r="2.2" fill="#fff"/>
    </svg>
  );
}

export function LayersIcon({ color = 'currentColor', ...props }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth="3.4" strokeLinejoin="round" {...props}>
      <path d="M24 6 4 16l20 10 20-10z"/>
      <path d="m4 24 20 10 20-10"/>
      <path d="m4 32 20 10 20-10"/>
    </svg>
  );
}

export function MegaphoneIcon({ color = 'currentColor', ...props }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth="3.4" strokeLinejoin="round" {...props}>
      <path d="M6 20v10h8l18 10V10L14 20z"/>
      <path d="M14 30l3 10h5l-2-9"/>
      <path d="M38 18l5-3M39 25h6M38 32l5 3" strokeLinecap="round"/>
    </svg>
  );
}

export function SignBoardIcon({ color = 'currentColor', ...props }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth="3.4" {...props}>
      <rect x="5" y="7" width="38" height="24" rx="3"/>
      <path d="M24 31v12M16 43h16" strokeLinecap="round"/>
      <rect x="11" y="13" width="26" height="12" rx="1" fill={color} opacity=".18"/>
    </svg>
  );
}

export function EnvelopeIcon({ color = 'currentColor', ...props }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth="3.4" strokeLinejoin="round" {...props}>
      <path d="M5 20 24 6l19 14v22H5z"/>
      <path d="m5 20 19 13 19-13"/>
      <path d="M24 23c-4-6-11-2-6 3l6 5 6-5c5-5-2-9-6-3z" fill={color}/>
    </svg>
  );
}

export function RollIcon({ color = 'currentColor', ...props }) {
  return (
    <svg viewBox="0 0 48 48" {...props}>
      <path d="M8 14h24v24H8z" fill={color}/>
      <ellipse cx="8" cy="26" rx="5" ry="12" fill={color}/>
      <ellipse cx="32" cy="26" rx="5" ry="12" fill="#5fd37f"/>
      <ellipse cx="32" cy="26" rx="2" ry="4" fill="#0b6b2c"/>
      <path d="M36 30h8v8h-8" fill={color}/>
    </svg>
  );
}

export function CartIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M3 4h2l2.5 11h11L21 8H7"/>
      <circle cx="9" cy="19" r="1.5"/>
      <circle cx="17" cy="19" r="1.5"/>
    </svg>
  );
}

export function GridIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" {...props}>
      <rect x="3" y="3" width="7" height="7" rx="1"/>
      <rect x="14" y="3" width="7" height="7" rx="1"/>
      <rect x="3" y="14" width="7" height="7" rx="1"/>
      <rect x="14" y="14" width="7" height="7" rx="1"/>
    </svg>
  );
}

export function WhatsAppIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2s-1 .3-3.4-.7a11.6 11.6 0 0 1-4.6-4.1c-.4-.5-1.1-1.6-1.1-3s.7-2.1 1-2.4.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6a8.4 8.4 0 0 0 1.6 2 7.6 7.6 0 0 0 2.2 1.4c.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3a2.4 2.4 0 0 1-.1 1.3z"/>
    </svg>
  );
}

export function DocumentIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M6 2h9l5 5v15H6z"/>
      <path d="M14 2v6h6M9 13h8M9 17h8"/>
    </svg>
  );
}

export function HeadsetIcon(props) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3.4" {...props}>
      <path d="M8 28v-6a16 16 0 0 1 32 0v6"/>
      <rect x="5" y="26" width="8" height="12" rx="3" fill="currentColor"/>
      <rect x="35" y="26" width="8" height="12" rx="3" fill="currentColor"/>
      <path d="M39 38c0 5-6 6-11 6" strokeLinecap="round"/>
    </svg>
  );
}

export function AwardIcon(props) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" {...props}>
      <circle cx="24" cy="18" r="13"/>
      <path d="m24 11 2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7z" fill="currentColor"/>
      <path d="m15 28-5 14 7-3 4 6 3-12M33 28l5 14-7-3-4 6-3-12"/>
    </svg>
  );
}

export function BoltIcon(props) {
  return (
    <svg viewBox="0 0 48 48" fill="currentColor" {...props}>
      <path d="M28 3 9 28h13l-4 17 21-27H25z"/>
    </svg>
  );
}

export function EditIcon(props) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinejoin="round" {...props}>
      <path d="M38 26v16H6V10h16"/>
      <path d="M34 6l8 8-18 18h-8v-8z"/>
    </svg>
  );
}

export function TruckIcon(props) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinejoin="round" {...props}>
      <path d="M3 10h26v24H3zM29 18h9l7 8v8H29z"/>
      <circle cx="12" cy="36" r="4" fill="var(--card)"/>
      <circle cx="36" cy="36" r="4" fill="var(--card)"/>
    </svg>
  );
}

export function PinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/>
    </svg>
  );
}

export function PhoneIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/>
    </svg>
  );
}

export function MailIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M3 5h18v14H3zm9 7 8-5.5V6H4v.5z"/>
    </svg>
  );
}

export function SendIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M2 21 23 12 2 3v7l15 2-15 2z"/>
    </svg>
  );
}

export function PeopleIcon(props) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" {...props}>
      <circle cx="24" cy="14" r="6"/>
      <circle cx="11" cy="18" r="4.5"/>
      <circle cx="37" cy="18" r="4.5"/>
      <path d="M13 38c0-7 5-12 11-12s11 5 11 12zM3 36c0-5 3-9 8-9M45 36c0-5-3-9-8-9"/>
    </svg>
  );
}

export function ShieldIcon(props) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3.4" {...props}>
      <path d="M24 4 7 10v12c0 11 7 19 17 22 10-3 17-11 17-22V10z"/>
      <path d="m16 24 6 6 11-12"/>
    </svg>
  );
}

export function StarIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z"/>
    </svg>
  );
}

export function HoardingIcon(props) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3.4" {...props}>
      <rect x="6" y="10" width="36" height="22" rx="2"/>
      <path d="M14 10V5M24 10V5M34 10V5M24 32v11M16 43h16" strokeLinecap="round"/>
    </svg>
  );
}

export function StickerIcon(props) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinejoin="round" {...props}>
      <path d="M16 6h12l14 14v12L32 42H16L6 32V16z"/>
      <path d="M28 6c0 9 5 14 14 14"/>
    </svg>
  );
}

export function StandeeIcon(props) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinejoin="round" {...props}>
      <path d="M11 5h26v35H11z"/>
      <path d="M18 5v10a6 6 0 0 0 12 0M7 43h34" strokeLinecap="round"/>
    </svg>
  );
}

export function PhotosIcon(props) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" {...props}>
      <path d="M12 13 38 9l5 26-5 1"/>
      <rect x="10" y="13" width="27" height="25" rx="3"/>
      <path d="m7 17-4 1 4 24 22-3M13 34l8-10 5 6 3-3 6 7"/>
      <circle cx="30" cy="20" r="2.2"/>
    </svg>
  );
}

export function DesignToolsIcon(props) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" {...props}>
      <path d="m18 23-11 11-2 9 9-2 11-11M30 18 38 6l5 5-13 13"/>
      <path d="M12 5 43 36l-7 7L5 12z"/>
      <path d="m17 10-4 4M23 16l-3 3M31 24l-4 4M37 30l-3 3" strokeLinecap="round"/>
    </svg>
  );
}

export function BoardsIcon(props) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" {...props}>
      <path d="M6 30 28 36V10L6 5z" fill="currentColor" fillOpacity=".18" />
      <path d="m28 14 6 1.5v26L13 36M34 19l7 1.7V45L21 40" />
    </svg>
  );
}

export function GiftIcon(props) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" {...props}>
      <path d="M8 23h32v20H8z" fill="currentColor" fillOpacity=".18" />
      <path d="M5 14h38v9H5zM24 14v29M24 14c-4-11-15-10-13-3 1 3 7 3 13 3zM24 14c4-11 15-10 13-3-1 3-7 3-13 3z" />
    </svg>
  );
}

export function FabricationIcon(props) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" {...props}>
      <path d="M40 9l-7 7-4-1-1-4 7-7a11 11 0 0 0-14 14L6 33a5.5 5.5 0 0 0 8 8l15-15A11 11 0 0 0 40 9z" fill="currentColor" fillOpacity=".18" />
      <path d="m31 31 11 11M7 7l9 9" />
    </svg>
  );
}

export function PrinterLineIcon(props) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinejoin="round" {...props}>
      <path d="M13 17V6h22v11M13 35H5V17h38v18h-8" />
      <path d="M13 28h22v14H13zM19 35h10" />
      <path d="M34 23h3" strokeLinecap="round" />
    </svg>
  );
}

export function PenIcon(props) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="round" {...props}>
      <path d="M5 43l5-22 14-7 10 10-7 14zM5 43l14-14" />
      <path d="M24 14l5-5 10 10-5 5M31 7l4-3 9 9-3 4" />
      <circle cx="21" cy="27" r="2.6" />
    </svg>
  );
}

export function GearIcon(props) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinejoin="round" {...props}>
      {/* one tooth, repeated around the wheel */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <path key={angle} d="M17.7 8.7 20 8l1-4h6l1 4 2.3.7 1.8.8" transform={`rotate(${angle} 24 24)`} />
      ))}
      <circle cx="24" cy="24" r="6.5" />
    </svg>
  );
}
