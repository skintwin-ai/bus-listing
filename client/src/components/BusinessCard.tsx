/*
 * DESIGN: Dark Atlas Interface
 * Business card component with glass morphism and glowing accents
 */

import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Star, ExternalLink } from "lucide-react";
import type { Business } from "@/lib/types";
import { motion } from "framer-motion";

interface BusinessCardProps {
  business: Business;
  index?: number;
  showMarker?: boolean;
}

export default function BusinessCard({ business, index = 0, showMarker = true }: BusinessCardProps) {
  const markerLabel = String.fromCharCode(65 + (index % 26)); // A, B, C, ...

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Link href={`/${business.countryCode.toLowerCase()}/${business.city.toLowerCase().replace(/\s+/g, "-")}/${business.id}/${business.slug}`}>
        <Card className="glass-card group cursor-pointer transition-all duration-300 hover:scale-[1.02] overflow-hidden">
          {/* Image */}
          {business.images[0] && (
            <div className="relative h-40 overflow-hidden">
              <img
                src={business.images[0]}
                alt={business.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
              
              {/* Marker badge */}
              {showMarker && (
                <div className="absolute top-3 left-3 map-marker">
                  {markerLabel}
                </div>
              )}

              {/* Rating badge */}
              {business.rating && (
                <div className="absolute top-3 right-3 flex items-center gap-1 bg-background/80 backdrop-blur-sm px-2 py-1 rounded-full">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span className="text-xs font-medium">{business.rating}</span>
                </div>
              )}
            </div>
          )}

          <CardContent className="p-4 space-y-3">
            {/* Category badge */}
            <Badge variant="secondary" className="text-xs">
              {business.category}
            </Badge>

            {/* Business name */}
            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
              {business.name}
            </h3>

            {/* Address */}
            <div className="flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-primary/70" />
              <span className="line-clamp-2">
                {business.address.street}, {business.address.city}
              </span>
            </div>

            {/* Description */}
            <p className="text-sm text-muted-foreground line-clamp-2">
              {business.description}
            </p>

            {/* Footer */}
            <div className="flex items-center justify-between pt-2 border-t border-border/50">
              {business.reviewCount && (
                <span className="text-xs text-muted-foreground">
                  {business.reviewCount} reviews
                </span>
              )}
              <span className="text-xs text-primary flex items-center gap-1 group-hover:gap-2 transition-all">
                View Details
                <ExternalLink className="w-3 h-3" />
              </span>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
