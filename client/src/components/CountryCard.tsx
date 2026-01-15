/*
 * DESIGN: Dark Atlas Interface
 * Country card component for the countries listing
 */

import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Globe, Building2, ChevronRight } from "lucide-react";
import type { Country } from "@/lib/types";
import { motion } from "framer-motion";

interface CountryCardProps {
  country: Country;
  index?: number;
}

export default function CountryCard({ country, index = 0 }: CountryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.03 }}
    >
      <Link href={`/${country.code.toLowerCase()}`}>
        <Card className="glass-card group cursor-pointer transition-all duration-300 hover:scale-[1.02]">
          <CardContent className="p-4 flex items-center gap-4">
            {/* Country icon/flag placeholder */}
            <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:border-primary/50 transition-colors shrink-0">
              <Globe className="w-6 h-6 text-primary" />
            </div>

            {/* Country info */}
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                {country.name}
              </h3>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Building2 className="w-3.5 h-3.5" />
                <span>{country.businessCount.toLocaleString()} businesses</span>
              </div>
            </div>

            {/* Arrow */}
            <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0" />
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
