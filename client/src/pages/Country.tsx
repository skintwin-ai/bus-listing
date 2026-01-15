/*
 * DESIGN: Dark Atlas Interface
 * Country page with A-Z city filter and city listings
 */

import { useState, useMemo } from "react";
import { useParams } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CityCard from "@/components/CityCard";
import AlphabetFilter from "@/components/AlphabetFilter";
import Breadcrumb from "@/components/Breadcrumb";
import { Input } from "@/components/ui/input";
import { MapView } from "@/components/Map";
import { getCountryByCode, getCitiesByCountry } from "@/lib/data";
import { Search, MapPin, Building2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Country() {
  const params = useParams<{ countryCode: string }>();
  const countryCode = params.countryCode?.toUpperCase() || "";
  
  const [searchQuery, setSearchQuery] = useState("");
  const [activeLetter, setActiveLetter] = useState<string | null>(null);

  const country = getCountryByCode(countryCode);
  const cities = getCitiesByCountry(countryCode);

  // Get available first letters
  const availableLetters = useMemo(() => {
    const letters = new Set(cities.map((c) => c.name[0].toUpperCase()));
    return Array.from(letters).sort();
  }, [cities]);

  // Filter cities
  const filteredCities = useMemo(() => {
    let filtered = cities;

    if (searchQuery) {
      filtered = filtered.filter((c) =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (activeLetter) {
      filtered = filtered.filter(
        (c) => c.name[0].toUpperCase() === activeLetter
      );
    }

    return filtered.sort((a, b) => a.name.localeCompare(b.name));
  }, [cities, searchQuery, activeLetter]);

  if (!country) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">Country Not Found</h1>
            <p className="text-muted-foreground">
              The country you're looking for doesn't exist in our directory.
            </p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const totalBusinesses = cities.reduce((acc, c) => acc + c.businessCount, 0);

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
                { label: country.name },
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
                    Businesses in {country.name}
                  </h1>
                  <p className="text-muted-foreground">
                    {cities.length} cities · {totalBusinesses.toLocaleString()} businesses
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
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search cities..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-background/50"
              />
            </div>

            {/* A-Z Filter */}
            <AlphabetFilter
              activeLetter={activeLetter}
              availableLetters={availableLetters}
              onLetterClick={setActiveLetter}
            />
          </div>
        </section>

        {/* Map & Cities Grid */}
        <section className="py-8">
          <div className="container">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Map */}
              <div className="lg:col-span-1 h-[400px] lg:h-[500px] rounded-xl overflow-hidden glow-border sticky top-24">
                <MapView
                  onMapReady={(map) => {
                    map.setCenter(country.coordinates);
                    map.setZoom(5);

                    // Add markers for cities
                    filteredCities.forEach((city) => {
                      const marker = new google.maps.Marker({
                        position: city.coordinates,
                        map,
                        title: city.name,
                        icon: {
                          path: google.maps.SymbolPath.CIRCLE,
                          scale: 8,
                          fillColor: "#22D3EE",
                          fillOpacity: 0.8,
                          strokeColor: "#0F172A",
                          strokeWeight: 2,
                        },
                      });

                      const infoWindow = new google.maps.InfoWindow({
                        content: `
                          <div style="padding: 8px;">
                            <h3 style="font-weight: 600;">${city.name}</h3>
                            <p style="font-size: 12px; color: #666;">${city.businessCount} businesses</p>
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

              {/* Cities Grid */}
              <div className="lg:col-span-2">
                {activeLetter && (
                  <p className="text-muted-foreground mb-4">
                    Showing cities starting with "{activeLetter}"
                  </p>
                )}

                {filteredCities.length === 0 ? (
                  <div className="text-center py-12">
                    <Building2 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium">No cities found</h3>
                    <p className="text-muted-foreground">
                      Try adjusting your search or filter
                    </p>
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 gap-4">
                    {filteredCities.map((city, index) => (
                      <CityCard key={city.slug} city={city} index={index} />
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
