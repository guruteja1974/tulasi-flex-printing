import {
  BoardsIcon,
  DesignToolsIcon,
  EnvelopeIcon,
  FabricationIcon,
  GiftIcon,
  LayersIcon,
  PrinterIcon,
  SignBoardIcon,
  StandeeIcon,
  StickerIcon,
  TruckIcon,
} from './Icons.jsx';

const icons = {
  flex: PrinterIcon,
  vinyl: StickerIcon,
  signs: SignBoardIcon,
  wedding: EnvelopeIcon,
  display: StandeeIcon,
  digital: LayersIcon,
  vehicle: TruckIcon,
  boards: BoardsIcon,
  design: DesignToolsIcon,
  gifts: GiftIcon,
  fabrication: FabricationIcon,
};

export default function ServiceIcon({ service }) {
  const Icon = icons[service.key];
  return <Icon style={{ color: service.color }} aria-hidden="true" />;
}
