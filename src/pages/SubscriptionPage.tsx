import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const SubscriptionPage = () => {
  const navigate = useNavigate();
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [subscribing, setSubscribing] = useState(false);

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase.auth.getUser();
      if (!data.user) {
        navigate("/login", { replace: true });
        return;
      }

      setUserId(data.user.id);
      setLoading(false);
    };

    load();
  }, [navigate]);

  const handleSubscribe = async () => {
    if (!userId) return;

    setSubscribing(true);
    const { error } = await supabase.from("seller_subscriptions").upsert(
      {
        user_id: userId,
        is_subscribed: true,
        subscribed_at: new Date().toISOString(),
      },
      { onConflict: "user_id" },
    );

    setSubscribing(false);
    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success("Subscription activated.");
    navigate("/seller-dashboard", { replace: true });
  };

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center">Loading...</div>;
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Seller subscription required</CardTitle>
          <CardDescription>Subscribe to unlock template access from your seller dashboard.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Starter Seller Plan · ₹499 / month</p>
        </CardContent>
        <CardFooter className="flex gap-3">
          <Button onClick={handleSubscribe} disabled={subscribing}>
            {subscribing ? "Processing..." : "Subscribe now"}
          </Button>
          <Button variant="outline" onClick={() => navigate("/seller-dashboard")}>Back</Button>
        </CardFooter>
      </Card>
    </main>
  );
};

export default SubscriptionPage;