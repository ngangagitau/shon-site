import React from 'react';
import {
  Code2,
  Network,
  ShieldCheck,
  Headphones,
  Globe,
  Cloud,
  PhoneCall,
  Briefcase,
  Server,
  Lock,
  Cpu,
  Database,
  Wifi
} from 'lucide-react';

export const ICON_MAP = {
  Code2,
  Network,
  ShieldCheck,
  Headphones,
  Globe,
  Cloud,
  PhoneCall,
  Briefcase,
  Server,
  Lock,
  Cpu,
  Database,
  Wifi
};

export const ICON_NAMES = Object.keys(ICON_MAP);

export function ServiceIcon({ name, size = 22, className = '' }) {
  const Icon = ICON_MAP[name] || Code2;
  return <Icon size={size} className={className} />;
}
