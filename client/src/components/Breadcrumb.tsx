/*
 * DESIGN: Dark Atlas Interface
 * Breadcrumb navigation component
 */

import { Link } from "wouter";
import { ChevronRight, Home } from "lucide-react";
import { Fragment } from "react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="flex items-center gap-1 text-sm text-muted-foreground overflow-x-auto pb-2">
      <Link href="/" className="flex items-center gap-1 hover:text-primary transition-colors shrink-0">
        <Home className="w-4 h-4" />
        <span className="hidden sm:inline">Home</span>
      </Link>

      {items.map((item, index) => (
        <Fragment key={index}>
          <ChevronRight className="w-4 h-4 shrink-0 text-muted-foreground/50" />
          {item.href ? (
            <Link
              href={item.href}
              className="hover:text-primary transition-colors truncate max-w-[150px] sm:max-w-none"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-foreground truncate max-w-[150px] sm:max-w-none">
              {item.label}
            </span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
