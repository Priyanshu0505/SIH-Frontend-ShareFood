import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Heart, Users, Utensils, HandHeart } from "lucide-react";
import heroImage from "@/assets/hero-food-donation.jpg";

const ctaButtons = [
  { 
    label: "Donate Food", 
    href: "/donate-food", 
    icon: Utensils, 
    variant: "primary" as const,
    description: "Share your excess food"
  },
  { 
    label: "Receive Food", 
    href: "/receive-food", 
    icon: Heart, 
    variant: "secondary" as const,
    description: "Find food near you"
  },
  { 
    label: "Donate Money", 
    href: "/donate-money", 
    icon: HandHeart, 
    variant: "secondary" as const,
    description: "Support our mission"
  },
  { 
    label: "Volunteer", 
    href: "/volunteer", 
    icon: Users, 
    variant: "outline" as const,
    description: "Join as a rider"
  },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="People sharing food with those in need"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full border border-primary/20"
            >
              <Heart className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Fighting Hunger Across India</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-5xl lg:text-7xl font-display font-bold leading-tight"
            >
              Save Food,{" "}
              <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                Share Hope
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-xl text-muted-foreground max-w-lg leading-relaxed"
            >
              Join India's largest food donation network. Connect surplus food with those who need it most. 
              Together, we can end hunger and reduce food waste.
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="grid grid-cols-3 gap-6 py-6"
            >
              <div className="text-center">
                <div className="impact-counter">2.5M+</div>
                <p className="text-sm text-muted-foreground">Meals Donated</p>
              </div>
              <div className="text-center">
                <div className="impact-counter">15K+</div>
                <p className="text-sm text-muted-foreground">Active Volunteers</p>
              </div>
              <div className="text-center">
                <div className="impact-counter">500+</div>
                <p className="text-sm text-muted-foreground">Partner NGOs</p>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {ctaButtons.map((button, index) => {
                const Icon = button.icon;
                return (
                  <motion.div
                    key={button.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 + index * 0.1, duration: 0.6 }}
                  >
                    <Link to={button.href} className="block group">
                      <div className="card-gradient p-6 rounded-xl hover:scale-105 transition-all duration-300">
                        <div className="flex items-center space-x-4">
                          <div className={`p-3 rounded-lg ${
                            button.variant === 'primary' 
                              ? 'bg-gradient-primary text-primary-foreground' 
                              : button.variant === 'secondary'
                              ? 'bg-secondary text-secondary-foreground'
                              : 'bg-muted text-muted-foreground'
                          }`}>
                            <Icon className="h-6 w-6" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold group-hover:text-primary transition-colors">
                              {button.label}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {button.description}
                            </p>
                          </div>
                          <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors group-hover:translate-x-1" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Right Side - Floating Cards Animation */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative hidden lg:block"
          >
            <div className="relative h-[600px]">
              {/* Floating Impact Cards */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 right-0 card-gradient p-6 rounded-xl w-64"
              >
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">₹50L+</div>
                  <p className="text-sm text-muted-foreground">Money Donated</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-40 left-0 card-gradient p-6 rounded-xl w-56"
              >
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary mb-2">1200+</div>
                  <p className="text-sm text-muted-foreground">Restaurant Partners</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -25, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute bottom-20 right-10 card-gradient p-6 rounded-xl w-60"
              >
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-2">95%</div>
                  <p className="text-sm text-muted-foreground">Food Rescued</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}