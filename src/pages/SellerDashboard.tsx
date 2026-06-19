import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const templates = [
  { id: "fashion-store", name: "Fashion Storefront", description: "Modern storefront for clothing sellers." },
  { id: "digital-products", name: "Digital Products", description: "Sell downloadable products and bundles." },
  { id: "local-services", name: "Local Services", description: "Booking-first template for local businesses." },
];

const SellerDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [displayName, setDisplayName] = useState("Seller");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase.auth.getUser();
      const user = data.user;

      if (!user) {
        navigate("/login", { replace: true });
        return;
      }

      const [{ data: profile }, { data: subscription }] = await Promise.all([
        supabase.from("profiles").select("display_name").eq("id", user.id).maybeSingle(),
        supabase
          .from("seller_subscriptions")
          .select("is_subscribed")
          .eq("user_id", user.id)
          .maybeSingle(),
      ]);

      if (profile?.display_name) {
        setDisplayName(profile.display_name);
      }

      setSubscribed(Boolean(subscription?.is_subscribed));
      setLoading(false);
    };

    load();
  }, [navigate]);

  const handleTemplateClick = (templateId: string) => {
    if (!subscribed) {
      toast.info("Please subscribe first to access templates.");
      navigate("/subscription");
      return;
    }

    navigate(`/templates/${templateId}`);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/login", { replace: true });
  };

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center">Loading dashboard...</div>;
  }

  return (
    <main className="min-h-screen p-6">
      <section className="mx-auto max-w-6xl space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold">Welcome, {displayName}</h1>
            <p className="text-sm text-muted-foreground">
              Subscription status: {subscribed ? "Active" : "Not subscribed"}
            </p>
          </div>
          <div className="flex gap-2">
            {!subscribed && <Button onClick={() => navigate("/subscription")}>Subscribe</Button>}
            <Button variant="outline" onClick={handleSignOut}>
              Sign out
            </Button>
          </div>
        </div>

        {subscribed && (
          <div className="rounded-md border border-border bg-card p-4 text-sm text-card-foreground">
            All seller templates are now unlocked in your dashboard.
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-3">
          {templates.map((template) => (
            <Card key={template.id}>
              <CardHeader>
                <CardTitle>{template.name}</CardTitle>
                <CardDescription>{template.description}</CardDescription>
              </CardHeader>
              <CardFooter>
                <Button className="w-full" onClick={() => handleTemplateClick(template.id)}>
                  Open template
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
};

export default SellerDashboard;