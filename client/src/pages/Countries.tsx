/*
 * DESIGN: Dark Atlas Interface
 * Countries listing page with world map and alphabetical country grid
 */

import { useState, useMemo } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CountryCard from "@/components/CountryCard";
import AlphabetFilter from "@/components/AlphabetFilter";
import Breadcrumb from "@/components/Breadcrumb";
import { Input } from "@/components/ui/input";
import { MapView } from "@/components/Map";
import { COUNTRIES } from "@/lib/data";
import { Search, Globe } from "lucide-react";
import { motion } from "framer-motion";

export default function Countries() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeLetter, setActiveLetter] = useState<string | null>(null);

  // Get available first letters
  const availableLetters = useMemo(() => {
    const letters = new Set(COUNTRIES.map((c) => c.name[0].toUpperCase()));
    return Array.from(letters).sort();
  }, []);

  // Filter countries
  const filteredCountries = useMemo(() => {
    let filtered = COUNTRIES;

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
  }, [searchQuery, activeLetter]);

  // Stats
  const totalBusinesses = COUNTRIES.reduce((acc, c) => acc + c.businessCount, 0);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border/50">
          {/* Background */}
          <div className="absolute inset-0">
            <img
              src="/images/world-map-dark.png"
              alt=""
              className="w-full h-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
          </div>

          <div className="container relative py-12">
            <Breadcrumb items={[{ label: "Countries" }]} />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mt-6 space-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center">
                  <Globe className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold">Browse Countries</h1>
                  <p className="text-muted-foreground">
                    {COUNTRIES.length} countries · {totalBusinesses.toLocaleString()} businesses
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
                placeholder="Search countries..."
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

        {/* Map & Countries Grid */}
        <section className="py-8">
          <div className="container">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Map */}
              <div className="lg:col-span-1 h-[400px] lg:h-[600px] rounded-xl overflow-hidden glow-border sticky top-24">
                <MapView
                  onMapReady={(map) => {
                    map.setCenter({ lat: 20, lng: 0 });
                    map.setZoom(2);

                    // Add markers for countries
                    filteredCountries.forEach((country) => {
                      const marker = new google.maps.Marker({
                        position: country.coordinates,
                        map,
                        title: country.name,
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
                            <h3 style="font-weight: 600;">${country.name}</h3>
                            <p style="font-size: 12px; color: #666;">${country.businessCount.toLocaleString()} businesses</p>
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

              {/* Countries Grid */}
              <div className="lg:col-span-2">
                {filteredCountries.length === 0 ? (
                  <div className="text-center py-12">
                    <Globe className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium">No countries found</h3>
                    <p className="text-muted-foreground">
                      Try adjusting your search or filter
                    </p>
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 gap-4">
                    {filteredCountries.map((country, index) => (
                      <CountryCard key={country.code} country={country} index={index} />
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
