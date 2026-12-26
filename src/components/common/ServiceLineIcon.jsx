import {
  EnvelopeIcon,
  GearIcon,
  GiftIcon,
  HoardingIcon,
  LayersIcon,
  PenIcon,
  PrinterLineIcon,
  SignBoardIcon,
  StandeeIcon,
  TruckIcon,
} from './Icons.jsx';

const icons = {
  flex: HoardingIcon,
  vinyl: LayersIcon,
  signs: SignBoardIcon,
  wedding: EnvelopeIcon,
  display: StandeeIcon,
  digital: PrinterLineIcon,
  vehicle: TruckIcon,
  boards: LayersIcon,
  design: PenIcon,
  gifts: GiftIcon,
  fabrication: GearIcon,
};

// One-colour outline icon of a service, in the current text colour.
export default function ServiceLineIcon({ service }) {
  const Icon = icons[service.key];
  return <Icon aria-hidden="true" />;
}
