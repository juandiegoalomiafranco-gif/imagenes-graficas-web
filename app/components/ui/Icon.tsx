import {
  ArrowUpRight, Clock, Eye, Factory, Globe, ClipboardList, KeyRound, Leaf, Lightbulb,
  Mail, MapPin, Megaphone, MessageCircle, Package, PenTool, Phone, Printer, Ruler, Truck,
  type LucideIcon,
} from "lucide-react";

/** Iconos de línea (lucide-react, ISC; propios del proyecto, no los de la referencia). */
const ICONS = {
  idea: Lightbulb,
  impresion: Printer,
  visibilidad: Eye,
  btl: Megaphone,
  importados: Globe,
  stock: Package,
  medida: Ruler,
  sostenible: Leaf,
  planear: ClipboardList,
  crear: PenTool,
  producir: Factory,
  logistica: Truck,
  llave: KeyRound,
  acceso: KeyRound,
  reloj: Clock,
  ubicacion: MapPin,
  telefono: Phone,
  correo: Mail,
  whatsapp: MessageCircle,
  flecha: ArrowUpRight,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof ICONS;

/** Trazo fino de 1.5 (S03/S08: icono de línea en `icon`, 100px / 79px / 65px según sección). */
export function Icon({ name, size = 79, className }: { name: IconName; size?: number; className?: string }) {
  const Cmp = ICONS[name];
  return <Cmp className={className} size={size} strokeWidth={1.5} aria-hidden="true" color="var(--icon)" />;
}
