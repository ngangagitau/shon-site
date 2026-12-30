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
  Wifi,
  Zap,
  FileCheck2,
  Wrench,
  Clock,
  Award,
  Shield,
  Rocket,
  Sparkles,
  Users,
  Layers,
  CheckCircle2,
  Star,
  Building2,
  HeartPulse,
  GraduationCap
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
  Wifi,
  Zap,
  FileCheck2,
  Wrench,
  Clock,
  Award,
  Shield,
  Rocket,
  Sparkles,
  Users,
  Layers,
  CheckCircle2,
  Star,
  Building2,
  HeartPulse,
  GraduationCap
};

export const ICON_NAMES = Object.keys(ICON_MAP);

export function ServiceIcon({ name, size = 22, className = '' }) {
  const Icon = ICON_MAP[name] || Code2;
  return <Icon size={size} className={className} />;
}
