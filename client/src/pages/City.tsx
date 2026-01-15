/*
 * DESIGN: Dark Atlas Interface
 * City page with business listings and map
 */

import { useState, useMemo } from "react";
import { useParams } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BusinessCard from "@/components/BusinessCard";
import Breadcrumb from "@/components/Breadcrumb";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapView } from "@/components/Map";
import {
  getCountryByCode,
  getCitiesByCountry,
  getBusinessesByCity,
  CATEGORIES,
} from "@/lib/data";
import { Search, MapPin, Building2, Filter } from "lucide-react";
import { motion } from "framer-motion";

export default function City() {
  const params = useParams<{ countryCode: string; city: string }>();
  const countryCode = params.countryCode?.toUpperCase() || "";
  const citySlug = params.city || "";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const country = getCountryByCode(countryCode);
  const cities = getCitiesByCountry(countryCode);
  const city = cities.find(
    (c) => c.slug.toLowerCase() === citySlug.toLowerCase()
  );
  const businesses = getBusinessesByCity(countryCode, citySlug);

  // Filter businesses
  const filteredBusinesses = useMemo(() => {
    let filtered = businesses;

    if (searchQuery) {
      filtered = filtered.filter(
        (b) =>
          b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          b.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          b.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter((b) => b.category === selectedCategory);
    }

    return filtered;
  }, [businesses, searchQuery, selectedCategory]);

  // Get unique categories in this city
  const availableCategories = useMemo(() => {
    const cats = new Set(businesses.map((b) => b.category));
    return Array.from(cats);
  }, [businesses]);

  if (!country || !city) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">Location Not Found</h1>
            <p className="text-muted-foreground">
              The city you're looking for doesn't exist in our directory.
            </p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border/50">
          <div className="absolute inset-0 dot-grid opacity-20" />

          <div className="container relative py-12">
            <Breadcrumb
              items={[
                { label: "Countries", href: "/countries" },
                { label: country.name, href: `/${countryCode.toLowerCase()}` },
                { label: city.name },
              ]}
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mt-6 space-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold">
                    Businesses in {city.name}
                  </h1>
                  <p className="text-muted-foreground">
                    {businesses.length} businesses · {country.name}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Filters Section */}
        <section className="py-6 border-b border-border/50 bg-card/30">
          <div className="container space-y-4">
            {/* Search */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search businesses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-background/50"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedCategory === null ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(null)}
                className={selectedCategory === null ? "bg-primary" : ""}
              >
                <Filter className="w-4 h-4 mr-1" />
                All Categories
              </Button>
              {availableCategories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={selectedCategory === category ? "bg-primary" : ""}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Map & Businesses Grid */}
        <section className="py-8">
          <div className="container">
            <div className="grid lg:grid-cols-5 gap-6">
              {/* Map */}
              <div className="lg:col-span-2 h-[400px] lg:h-[600px] rounded-xl overflow-hidden glow-border sticky top-24">
                <MapView
                  onMapReady={(map) => {
                    map.setCenter(city.coordinates);
                    map.setZoom(12);

                    // Add markers for businesses
                    filteredBusinesses.forEach((business, index) => {
                      const marker = new google.maps.Marker({
                        position: business.coordinates,
                        map,
                        label: {
                          text: String.fromCharCode(65 + index),
                          color: "#0F172A",
                          fontWeight: "bold",
                        },
                        icon: {
                          path: google.maps.SymbolPath.CIRCLE,
                          scale: 14,
                          fillColor: "#22D3EE",
                          fillOpacity: 1,
                          strokeColor: "#0F172A",
                          strokeWeight: 2,
                        },
                      });

                      const infoWindow = new google.maps.InfoWindow({
                        content: `
                          <div style="padding: 8px; max-width: 200px;">
                            <h3 style="font-weight: 600; margin-bottom: 4px;">${business.name}</h3>
                            <p style="font-size: 12px; color: #666;">${business.category}</p>
                            <p style="font-size: 12px; color: #666;">${business.address.street}</p>
                          </div>
                        `,
                      });

                      marker.addListener("click", () => {
                        infoWindow.open(map, marker);
                      });
                    });
                  }}
                />
              </div>

              {/* Businesses Grid */}
              <div className="lg:col-span-3">
                {selectedCategory && (
                  <p className="text-muted-foreground mb-4">
                    Showing {selectedCategory} businesses
                  </p>
                )}

                {filteredBusinesses.length === 0 ? (
                  <div className="text-center py-12">
                    <Building2 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium">No businesses found</h3>
                    <p className="text-muted-foreground">
                      Try adjusting your search or filter
                    </p>
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 gap-4">
                    {filteredBusinesses.map((business, index) => (
                      <BusinessCard
                        key={business.id}
                        business={business}
                        index={index}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
