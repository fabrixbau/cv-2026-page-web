import type { ReactNode } from "react";
import { ArrowUpRight } from "@/components/icons";

export function ExternalLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} target="_blank" rel="noreferrer" className={`external-link ${className}`}>{children}<ArrowUpRight /></a>;
}
