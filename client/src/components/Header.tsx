import { ShoppingCart, Search, MapPin, User, Menu, LogOut } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useQuery } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface HeaderProps {
  cartItemCount: number;
  onCartClick: () => void;
  onSearchChange: (value: string) => void;
}

interface User {
  id: string;
  username: string;
}

export function Header({ cartItemCount, onCartClick, onSearchChange }: HeaderProps) {
  const [, navigate] = useLocation();
  const [searchValue, setSearchValue] = useState("");
  const { toast } = useToast();

  // Fetch current user
  const { data: user } = useQuery<User | null>({
    queryKey: ["/api/user"],
  });

  const handleLogout = async () => {
    try {
      await apiRequest("POST", "/api/auth/logout", {});
      await queryClient.invalidateQueries({ queryKey: ["/api/user"] });
      toast({
        title: "Logged out",
        description: "You have been logged out successfully",
      });
      navigate("/");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to logout",
        variant: "destructive",
      });
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
    onSearchChange(value);
  };

  return (
    <header className="sticky top-0 z-50 bg-primary text-primary-foreground">
      {/* Top bar - Hidden on mobile */}
      <div className="hidden md:block bg-primary/90">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-primary-foreground/80">
            <MapPin className="w-4 h-4" />
            <span data-testid="text-location">Deliver to Mumbai 400001</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/orders">
              <button className="text-primary-foreground/80 hover-elevate px-3 py-1 rounded-md" data-testid="link-orders">
                Returns & Orders
              </button>
            </Link>
            {user ? (
              <div className="flex items-center gap-3">
                <button className="text-primary-foreground/80 hover-elevate px-3 py-1 rounded-md flex items-center gap-2" data-testid="button-account">
                  <User className="w-4 h-4" />
                  <span>{user.username}</span>
                </button>
                <button 
                  className="text-primary-foreground/80 hover-elevate px-3 py-1 rounded-md flex items-center gap-2"
                  onClick={handleLogout}
                  data-testid="button-logout"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <Link href="/login">
                <button className="text-primary-foreground/80 hover-elevate px-3 py-1 rounded-md flex items-center gap-2" data-testid="button-login">
                  <User className="w-4 h-4" />
                  <span>Sign In</span>
                </button>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="bg-primary text-primary-foreground border-b border-primary-foreground/10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4 md:gap-6">
          {/* Mobile menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button size="icon" variant="ghost" className="md:hidden text-primary-foreground" data-testid="button-menu">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <div className="flex flex-col gap-4 mt-6">
                <Link href="/">
                  <button className="w-full text-left px-4 py-2 hover-elevate rounded-md" data-testid="link-home-mobile">
                    Home
                  </button>
                </Link>
                <Link href="/orders">
                  <button className="w-full text-left px-4 py-2 hover-elevate rounded-md" data-testid="link-orders-mobile">
                    My Orders
                  </button>
                </Link>
                {user ? (
                  <>
                    <button className="w-full text-left px-4 py-2 hover-elevate rounded-md" data-testid="button-account-mobile">
                      {user.username}
                    </button>
                    <button 
                      className="w-full text-left px-4 py-2 hover-elevate rounded-md"
                      onClick={handleLogout}
                      data-testid="button-logout-mobile"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <Link href="/login">
                    <button className="w-full text-left px-4 py-2 hover-elevate rounded-md" data-testid="button-login-mobile">
                      Sign In
                    </button>
                  </Link>
                )}
              </div>
            </SheetContent>
          </Sheet>

          {/* Logo */}
          <Link href="/">
            <button className="flex items-center gap-2 hover-elevate px-3 py-2 rounded-md" data-testid="link-logo">
              <ShoppingCart className="w-6 h-6 md:w-7 md:h-7" />
              <span className="font-heading font-bold text-xl md:text-2xl">GroceryMart</span>
            </button>
          </Link>

          {/* Search bar */}
          <div className="flex-1 max-w-2xl hidden md:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search for groceries, vegetables, spices and more..."
                className="pl-10 bg-background text-foreground border-0 h-10"
                value={searchValue}
                onChange={handleSearchChange}
                data-testid="input-search"
              />
            </div>
          </div>

          {/* Cart button */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="relative text-primary-foreground" 
            onClick={onCartClick}
            data-testid="button-cart"
          >
            <ShoppingCart className="w-6 h-6" />
            {cartItemCount > 0 && (
              <Badge 
                className="absolute -top-1 -right-1 h-5 min-w-5 flex items-center justify-center px-1 bg-destructive text-destructive-foreground text-xs"
                data-testid="badge-cart-count"
              >
                {cartItemCount}
              </Badge>
            )}
          </Button>
        </div>

        {/* Mobile search */}
        <div className="md:hidden px-4 pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search for groceries..."
              className="pl-9 bg-background text-foreground border-0 h-9 text-sm"
              value={searchValue}
              onChange={handleSearchChange}
              data-testid="input-search-mobile"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
