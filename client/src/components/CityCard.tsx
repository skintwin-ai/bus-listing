/*
 * DESIGN: Dark Atlas Interface
 * City card component for city listings
 */

import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Building2, ChevronRight } from "lucide-react";
import type { City } from "@/lib/types";
import { motion } from "framer-motion";

interface CityCardProps {
  city: City;
  index?: number;
}

export default function CityCard({ city, index = 0 }: CityCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.03 }}
    >
      <Link href={`/${city.countryCode.toLowerCase()}/${city.slug}`}>
        <Card className="glass-card group cursor-pointer transition-all duration-300 hover:scale-[1.02]">
          <CardContent className="p-4 flex items-center gap-4">
            {/* City icon */}
            <div className="w-10 h-10 rounded-lg bg-secondary border border-border/50 flex items-center justify-center group-hover:border-primary/50 transition-colors shrink-0">
              <MapPin className="w-5 h-5 text-primary" />
            </div>

            {/* City info */}
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-foreground group-hover:text-primary transition-colors truncate">
                {city.name}
              </h3>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Building2 className="w-3.5 h-3.5" />
                <span>{city.businessCount} businesses</span>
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
