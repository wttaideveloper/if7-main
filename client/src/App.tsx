import { Switch, Route } from "wouter";
import { PayPalScriptProvider } from "@paypal/react-paypal-js";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { paypalScriptOptions } from "@/lib/paypal";
import Home from "@/pages/home";
import About from "@/pages/about";
import Platform from "@/pages/platform";
import Approach from "@/pages/approach";
import Features from "@/pages/features";
import Products from "@/pages/products";
import ProductCheckout from "@/pages/product-checkout";
import Blog from "@/pages/blog";
import Donate from "@/pages/donate";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/platform" component={Platform} />
      <Route path="/approach" component={Approach} />
      <Route path="/features" component={Features} />
      <Route path="/products/checkout" component={ProductCheckout} />
      <Route path="/products" component={Products} />
      <Route path="/blog" component={Blog} />
      <Route path="/donate" component={Donate} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AppContent() {
  return (
    <TooltipProvider>
      <Toaster />
      <Router />
    </TooltipProvider>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <PayPalScriptProvider options={paypalScriptOptions}>
        <AppContent />
      </PayPalScriptProvider>
    </QueryClientProvider>
  );
}

export default App;
