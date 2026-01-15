/*
 * DESIGN: Dark Atlas Interface
 * Homepage with hero section, search, map, and featured businesses
 * 
 * Features:
 * - Full-width hero with topographic background
 * - Search bar with category and location filters
 * - Interactive map with business markers
 * - Featured businesses grid
 */

import { useState } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BusinessCard from "@/components/BusinessCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapView } from "@/components/Map";
import { BUSINESSES, COUNTRIES, CATEGORIES } from "@/lib/data";
import { Search, MapPin, Globe, Building2, ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  // Stats
  const totalBusinesses = COUNTRIES.reduce((acc, c) => acc + c.businessCount, 0);
  const totalCountries = COUNTRIES.length;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0">
            <img
              src="/images/hero-map-dark.png"
              alt=""
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
          </div>

          {/* Dot grid overlay */}
          <div className="absolute inset-0 dot-grid opacity-30" />

          {/* Content */}
          <div className="container relative py-20 lg:py-32">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl mx-auto text-center space-y-6"
            >
              {/* Badge */}
              <Badge variant="secondary" className="px-4 py-1.5 text-sm">
                <Sparkles className="w-3.5 h-3.5 mr-1.5" />
                Discover {totalBusinesses.toLocaleString()}+ businesses worldwide
              </Badge>

              {/* Heading */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                Find Local{" "}
                <span className="text-gradient-cyan">Businesses</span>
                <br />
                Near You
              </h1>

              {/* Subheading */}
              <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                Your trusted directory for discovering beauty salons, spas, hair studios, 
                and wellness centers in {totalCountries} countries.
              </p>

              {/* Search Bar */}
              <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto pt-4">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search businesses, services, or locations..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 h-12 bg-card/80 backdrop-blur-sm border-border/50 focus:border-primary/50 text-base"
                  />
                </div>
                <Button size="lg" className="h-12 px-8 btn-accent">
                  <Search className="w-5 h-5 mr-2" />
                  Search
                </Button>
              </div>

              {/* Quick stats */}
              <div className="flex flex-wrap justify-center gap-8 pt-8">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Globe className="w-5 h-5 text-primary" />
                  <span>{totalCountries} Countries</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Building2 className="w-5 h-5 text-primary" />
                  <span>{totalBusinesses.toLocaleString()} Businesses</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span>500+ Cities</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-16 border-t border-border/50">
          <div className="container">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold">Browse by Category</h2>
                <p className="text-muted-foreground mt-1">Find exactly what you're looking for</p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {CATEGORIES.map((category, index) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card className="glass-card group cursor-pointer transition-all duration-300 hover:scale-[1.02]">
                    <CardContent className="p-4 text-center">
                      <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto mb-3 group-hover:border-primary/50 transition-colors">
                        <Building2 className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="font-medium text-sm group-hover:text-primary transition-colors">
                        {category}
                      </h3>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Map & Featured Businesses Section */}
        <section className="py-16 border-t border-border/50 bg-card/30">
          <div className="container">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold">Featured Businesses</h2>
                <p className="text-muted-foreground mt-1">Top-rated establishments near you</p>
              </div>
              <Link href="/countries">
                <Button variant="ghost" className="gap-2">
                  View All
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>

            <div className="grid lg:grid-cols-5 gap-6">
              {/* Map */}
              <div className="lg:col-span-2 h-[400px] lg:h-auto rounded-xl overflow-hidden glow-border">
                <MapView
                  onMapReady={(map) => {
                    // Center on South Africa
                    map.setCenter({ lat: -26.2041, lng: 28.0473 });
                    map.setZoom(10);

                    // Add markers for businesses
                    BUSINESSES.forEach((business, index) => {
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

              {/* Business Cards */}
              <div className="lg:col-span-3 grid sm:grid-cols-2 gap-4">
                {BUSINESSES.slice(0, 4).map((business, index) => (
                  <BusinessCard key={business.id} business={business} index={index} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Countries Section */}
        <section className="py-16 border-t border-border/50">
          <div className="container">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold">Browse by Country</h2>
                <p className="text-muted-foreground mt-1">Explore businesses around the world</p>
              </div>
              <Link href="/countries">
                <Button variant="ghost" className="gap-2">
                  View All Countries
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>

            {/* World map background */}
            <div className="relative rounded-xl overflow-hidden glow-border">
              <img
                src="/images/world-map-dark.png"
                alt="World Map"
                className="w-full h-64 object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
              
              {/* Country badges overlay */}
              <div className="absolute inset-0 flex items-end p-6">
                <div className="flex flex-wrap gap-2">
                  {COUNTRIES.slice(0, 8).map((country) => (
                    <Link key={country.code} href={`/${country.code.toLowerCase()}`}>
                      <Badge
                        variant="secondary"
                        className="px-3 py-1.5 bg-card/80 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
                      >
                        <Globe className="w-3.5 h-3.5 mr-1.5" />
                        {country.name}
                      </Badge>
                    </Link>
                  ))}
                  <Link href="/countries">
                    <Badge
                      variant="outline"
                      className="px-3 py-1.5 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors cursor-pointer"
                    >
                      +{COUNTRIES.length - 8} more
                    </Badge>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 border-t border-border/50 bg-gradient-to-b from-card/50 to-background">
          <div className="container">
            <div className="max-w-2xl mx-auto text-center space-y-6">
              <h2 className="text-3xl font-bold">
                List Your Business
              </h2>
              <p className="text-muted-foreground">
                Join thousands of businesses already listed in our directory. 
                Get discovered by customers searching for services like yours.
              </p>
              <Button size="lg" className="btn-accent">
                Add Your Business
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
