import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Login from "./pages/Login.tsx";
import CreatorDashboard from "./pages/CreatorDashboard.tsx";
import SellerDashboard from "./pages/SellerDashboard.tsx";
import SubscriptionPage from "./pages/SubscriptionPage.tsx";
import TemplatePage from "./pages/TemplatePage.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/creator-dashboard" element={<CreatorDashboard />} />
          <Route path="/subscription" element={<SubscriptionPage />} />
          <Route path="/seller-dashboard" element={<SellerDashboard />} />
          <Route path="/templates/:templateId" element={<TemplatePage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
