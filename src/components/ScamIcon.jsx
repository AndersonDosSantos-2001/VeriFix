import {
  Banknote,
  CreditCard,
  MessageCircleWarning,
  ShieldAlert,
  ShoppingBag,
  SmartphoneNfc,
} from 'lucide-react';

const ICON_MAP = {
  banknote: Banknote,
  'shield-alert': ShieldAlert,
  'message-circle-warning': MessageCircleWarning,
  'smartphone-nfc': SmartphoneNfc,
  'credit-card': CreditCard,
  'shopping-bag': ShoppingBag,
};

export default function ScamIcon({ name, className = 'h-7 w-7' }) {
  const IconComponent = ICON_MAP[name] || ShieldAlert;
  return <IconComponent className={className} aria-hidden="true" />;
}
