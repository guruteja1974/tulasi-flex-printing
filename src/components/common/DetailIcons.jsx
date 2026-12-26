import {
  AwardIcon,
  DesignToolsIcon,
  GiftIcon,
  LayersIcon,
  PenIcon,
  ShieldIcon,
  TruckIcon,
} from './Icons.jsx';

const line = (content) =>
  function LineIcon(props) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        {...props}
      >
        {content}
      </svg>
    );
  };

export const ChevronIcon = line(<path d="m9 5 7 7-7 7" strokeWidth="2.4" />);
export const PlusIcon = line(<path d="M12 5v14M5 12h14" strokeWidth="2.4" />);
export const ArrowIcon = line(<path d="M4 12h16M14 6l6 6-6 6" strokeWidth="2.2" />);
export const SizeIcon = line(<><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 16l8-8M11 8h5v5M8 12v4h4" /></>);
export const RulerIcon = line(<path d="M3 16 16 3l5 5L8 21zM7 12l2 2M10 9l2 2M13 6l2 2" />);
export const SealIcon = line(<><path d="m12 2 2.6 2 3.300-.2 1 3.100 2.700 1.900L20.500 12l1.100 3.200-2.700 1.900-1 3.100-3.300-.2L12 22l-2.600-2-3.300.2-1-3.100-2.700-1.900L3.500 12 2.400 8.800l2.700-1.900 1-3.100 3.300.2z" /><path d="m8.500 12 2.500 2.500 4.500-5" /></>);
export const RequirementIcon = line(<path d="M6 2h9l4 4v16H6zM15 2v4h4M9 11h7M9 14.500h7M9 18h4" />);
export const MonitorIcon = line(<path d="M3 4h18v12H3zM12 16v4M8 20.500h8" />);
export const UploadIcon = line(<path d="M7 18a5 5 0 1 1 1-9.900A6 6 0 0 1 19 9a4.500 4.500 0 0 1 0 9M12 11v10M8.500 14.500 12 11l3.500 3.500" />);
export const QuestionIcon = line(<><circle cx="12" cy="12" r="10" /><path d="M9 9.500a3 3 0 1 1 4 2.800c-.7.300-1 .8-1 1.700M12 17.200v.1" strokeWidth="2" /></>);

const featureIcons = {
  award: AwardIcon,
  layers: LayersIcon,
  shield: ShieldIcon,
  tools: DesignToolsIcon,
  truck: TruckIcon,
  gift: GiftIcon,
  pen: PenIcon,
  check: SealIcon,
  rain: line(<path d="M7 15a4.500 4.500 0 1 1 .8-8.900A5.500 5.500 0 0 1 18.200 7.500 3.800 3.800 0 0 1 18 15M8 18l-1 3M12 16l-1 3M16 18l-1 3M12 21.500v.1" />),
  gauge: line(<><path d="M4.500 19a9.500 9.500 0 1 1 15 0zM12 14l4-5" /><circle cx="12" cy="14" r="1.500" /><path d="M5.500 13h1M12 6.500v1M18.500 13h-1M7.500 8.500l.7.7" /></>),
  cut: line(<><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><path d="M8.500 7.700 20 17M8.500 16.300 20 7" /></>),
  bulb: line(<path d="M9 18h6M10 21.500h4M8.500 15A6.500 6.500 0 1 1 15.500 15c-.7.600-.5 1.500-.5 3H9c0-1.500.2-2.400-.5-3zM12 11v4" />),
  heart: line(<path d="M12 20.500C5 15.500 2.500 12 2.500 8.500a4.800 4.800 0 0 1 9.500-1.300 4.800 4.800 0 0 1 9.500 1.300c0 3.500-2.500 7-9.500 12z" />),
  clock: line(<><circle cx="12" cy="12" r="9.500" /><path d="M12 6.500V12l3.500 2.500" /></>),
  bag: line(<path d="M4 8h16l1 13H3zM8 8V6.500a4 4 0 0 1 8 0V8" />),
  repeat: line(<path d="M4 11a8 8 0 0 1 14-4.500L20.500 9M20.500 4v5h-5M20 13a8 8 0 0 1-14 4.500L3.500 15M3.500 20v-5h5" />),
  stack: line(<path d="M4 17h16v4H4zM4 11h16v4H4zM4 5h16v4H4z" />),
  eye: line(<><path d="M1.500 12S5.500 5 12 5s10.500 7 10.500 7-4 7-10.500 7S1.500 12 1.500 12z" /><circle cx="12" cy="12" r="3.200" /></>),
  feather: line(<path d="M20 4c-7-2-14 3-14 11v3M4 21l12-12M6 16h7c4-2 7-6 7-12" />),
  chat: line(<path d="M3 4h18v13H11l-5 4v-4H3zM7.500 9h9M7.500 12.500h6" />),
};

export function FeatureIcon({ name, ...props }) {
  const Icon = featureIcons[name];
  return <Icon aria-hidden="true" {...props} />;
}
