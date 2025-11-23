import { Link } from "wouter";
import { ShoppingCart } from "lucide-react";
import paymentBanner from "@assets/generated_images/payment_trust_badges_banner.png";

export function Footer() {
  return (
    <footer className="bg-card border-t mt-auto">
      {/* Trust badges */}
      <div className="border-b bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <img 
            src={paymentBanner} 
            alt="Payment methods and security" 
            className="w-full h-20 object-contain"
            data-testid="img-payment-badges"
          />
        </div>
      </div>

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <ShoppingCart className="w-6 h-6 text-primary" />
              <span className="font-heading font-bold text-xl">ShopIndia</span>
            </div>
            <p className="text-sm text-muted-foreground">
              India's premier online shopping destination for Electronics, Fashion, Home & Kitchen, Books, and more.
            </p>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/help">
                  <button className="text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 -mx-2 rounded" data-testid="link-help">
                    Help Center
                  </button>
                </Link>
              </li>
              <li>
                <Link href="/returns">
                  <button className="text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 -mx-2 rounded" data-testid="link-returns">
                    Returns & Refunds
                  </button>
                </Link>
              </li>
              <li>
                <Link href="/shipping">
                  <button className="text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 -mx-2 rounded" data-testid="link-shipping">
                    Shipping Info
                  </button>
                </Link>
              </li>
              <li>
                <Link href="/track">
                  <button className="text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 -mx-2 rounded" data-testid="link-track">
                    Track Order
                  </button>
                </Link>
              </li>
            </ul>
          </div>

          {/* About Us */}
          <div>
            <h3 className="font-semibold mb-4">About Us</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about">
                  <button className="text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 -mx-2 rounded" data-testid="link-about">
                    Our Story
                  </button>
                </Link>
              </li>
              <li>
                <Link href="/careers">
                  <button className="text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 -mx-2 rounded" data-testid="link-careers">
                    Careers
                  </button>
                </Link>
              </li>
              <li>
                <Link href="/press">
                  <button className="text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 -mx-2 rounded" data-testid="link-press">
                    Press
                  </button>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <button className="text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 -mx-2 rounded" data-testid="link-contact">
                    Contact Us
                  </button>
                </Link>
              </li>
            </ul>
          </div>

          {/* Download App */}
          <div>
            <h3 className="font-semibold mb-4">Download App</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Shop on the go! Get the app for exclusive deals.
            </p>
            <div className="flex flex-col gap-2">
              <button className="px-4 py-2 bg-card border rounded-md text-sm font-medium hover-elevate" data-testid="button-app-store">
                Download on App Store
              </button>
              <button className="px-4 py-2 bg-card border rounded-md text-sm font-medium hover-elevate" data-testid="button-play-store">
                Get it on Google Play
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p data-testid="text-copyright">© 2024 ShopIndia. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/privacy">
                <button className="hover:text-foreground hover-elevate px-2 py-1 rounded" data-testid="link-privacy">
                  Privacy Policy
                </button>
              </Link>
              <Link href="/terms">
                <button className="hover:text-foreground hover-elevate px-2 py-1 rounded" data-testid="link-terms">
                  Terms of Service
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
