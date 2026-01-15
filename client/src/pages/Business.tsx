/*
 * DESIGN: Dark Atlas Interface
 * Business detail page with image gallery, posts feed, and sidebar info
 */

import { useParams } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { MapView } from "@/components/Map";
import { getBusinessById, getCountryByCode } from "@/lib/data";
import {
  MapPin,
  Globe,
  Phone,
  Mail,
  Star,
  ExternalLink,
  Share2,
  Calendar,
  Building2,
  Clock,
  ChevronRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

export default function Business() {
  const params = useParams<{
    countryCode: string;
    city: string;
    businessId: string;
    slug: string;
  }>();

  const business = getBusinessById(params.businessId || "");
  const country = business ? getCountryByCode(business.countryCode) : null;

  if (!business || !country) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <Building2 className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-2">Business Not Found</h1>
            <p className="text-muted-foreground">
              The business you're looking for doesn't exist in our directory.
            </p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: business.name,
        text: business.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied to clipboard!");
    }
  };

  const citySlug = business.city.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border/50">
          {/* Background image */}
          {business.images[0] && (
            <div className="absolute inset-0">
              <img
                src={business.images[0]}
                alt=""
                className="w-full h-full object-cover opacity-20"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
            </div>
          )}

          <div className="container relative py-8">
            <Breadcrumb
              items={[
                { label: "Countries", href: "/countries" },
                {
                  label: country.name,
                  href: `/${business.countryCode.toLowerCase()}`,
                },
                {
                  label: business.city,
                  href: `/${business.countryCode.toLowerCase()}/${citySlug}`,
                },
                { label: business.name },
              ]}
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mt-6"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                <div className="space-y-3">
                  <Badge variant="secondary">{business.category}</Badge>
                  <h1 className="text-3xl lg:text-4xl font-bold">
                    {business.name}
                  </h1>
                  <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span>
                        {business.address.city}, {country.name}
                      </span>
                    </div>
                    {business.rating && (
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                        <span>{business.rating}</span>
                        <span className="text-muted-foreground/60">
                          ({business.reviewCount} reviews)
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={handleShare}>
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                  {business.website && (
                    <Button size="sm" className="btn-accent" asChild>
                      <a
                        href={business.website}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Globe className="w-4 h-4 mr-2" />
                        Visit Website
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-8">
          <div className="container">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left Column - Image & Posts */}
              <div className="lg:col-span-2 space-y-6">
                {/* Main Image */}
                {business.images[0] && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                  >
                    <Card className="glass-card overflow-hidden">
                      <img
                        src={business.images[0]}
                        alt={business.name}
                        className="w-full h-64 lg:h-80 object-cover"
                      />
                    </Card>
                  </motion.div>
                )}

                {/* Description */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <Card className="glass-card">
                    <CardHeader>
                      <CardTitle className="text-lg">About</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed">
                        {business.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Posts Feed */}
                {business.posts.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                  >
                    <Card className="glass-card">
                      <CardHeader>
                        <CardTitle className="text-lg">Recent Updates</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        {business.posts.map((post, index) => (
                          <div key={post.id}>
                            {index > 0 && <Separator className="mb-6" />}
                            <div className="space-y-3">
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Calendar className="w-4 h-4" />
                                <span>
                                  {new Date(post.date).toLocaleDateString(
                                    "en-US",
                                    {
                                      year: "numeric",
                                      month: "long",
                                      day: "numeric",
                                    }
                                  )}
                                </span>
                              </div>
                              <p className="text-foreground">{post.content}</p>
                              {post.image && (
                                <img
                                  src={post.image}
                                  alt=""
                                  className="w-full h-48 object-cover rounded-lg mt-3"
                                />
                              )}
                            </div>
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                  </motion.div>
                )}
              </div>

              {/* Right Column - Sidebar */}
              <div className="space-y-6">
                {/* Contact Info */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <Card className="glass-card">
                    <CardHeader>
                      <CardTitle className="text-lg">Contact</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Address */}
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-primary mt-0.5" />
                        <div>
                          <p className="font-medium">Address</p>
                          <p className="text-sm text-muted-foreground">
                            {business.address.street}
                            {business.address.suite &&
                              `, ${business.address.suite}`}
                            <br />
                            {business.address.city}
                            {business.address.state &&
                              `, ${business.address.state}`}{" "}
                            {business.address.zip}
                          </p>
                        </div>
                      </div>

                      {/* Phone */}
                      {business.phone && (
                        <div className="flex items-start gap-3">
                          <Phone className="w-5 h-5 text-primary mt-0.5" />
                          <div>
                            <p className="font-medium">Phone</p>
                            <a
                              href={`tel:${business.phone}`}
                              className="text-sm text-muted-foreground hover:text-primary transition-colors"
                            >
                              {business.phone}
                            </a>
                          </div>
                        </div>
                      )}

                      {/* Email */}
                      {business.email && (
                        <div className="flex items-start gap-3">
                          <Mail className="w-5 h-5 text-primary mt-0.5" />
                          <div>
                            <p className="font-medium">Email</p>
                            <a
                              href={`mailto:${business.email}`}
                              className="text-sm text-muted-foreground hover:text-primary transition-colors"
                            >
                              {business.email}
                            </a>
                          </div>
                        </div>
                      )}

                      {/* Website */}
                      {business.website && (
                        <div className="flex items-start gap-3">
                          <Globe className="w-5 h-5 text-primary mt-0.5" />
                          <div>
                            <p className="font-medium">Website</p>
                            <a
                              href={business.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
                            >
                              {business.website.replace(/^https?:\/\//, "")}
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Map */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <Card className="glass-card overflow-hidden">
                    <CardHeader>
                      <CardTitle className="text-lg">Location</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="h-[200px]">
                        <MapView
                          onMapReady={(map) => {
                            map.setCenter(business.coordinates);
                            map.setZoom(15);

                            new google.maps.Marker({
                              position: business.coordinates,
                              map,
                              title: business.name,
                              icon: {
                                path: google.maps.SymbolPath.CIRCLE,
                                scale: 12,
                                fillColor: "#22D3EE",
                                fillOpacity: 1,
                                strokeColor: "#0F172A",
                                strokeWeight: 2,
                              },
                            });
                          }}
                        />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Hours (placeholder) */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <Card className="glass-card">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Clock className="w-5 h-5" />
                        Business Hours
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">
                            Monday - Friday
                          </span>
                          <span>9:00 AM - 6:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Saturday</span>
                          <span>9:00 AM - 4:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Sunday</span>
                          <span className="text-muted-foreground">Closed</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
