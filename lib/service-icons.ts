import type { LucideIcon } from "lucide-react";
import { 
  Code, 
  Cloud, 
  Settings, 
  Shield, 
  Zap, 
  BarChart3,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

// Service icon mappings
export const serviceIcons: Record<string, LucideIcon> = {
  "mobile-apps": Smartphone,
  "custom-software": Code,
  "cloud-azure": Cloud,
  "devops": Settings,
  "identity-access": Shield,
  "automation-ai": Zap,
  "data-bi": BarChart3,
  "data-governance-security": ShieldCheck,
};

