import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";

const Index = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  const openSellerFlow = async () => {
    const { data } = await supabase.auth.getUser();

    if (!data.user) {
      navigate("/login");
      return;
    }

    const { data: subscription } = await supabase
      .from("seller_subscriptions")
      .select("is_subscribed")
      .eq("user_id", data.user.id)
      .maybeSingle();

    if (subscription?.is_subscribed) {
      navigate("/seller-dashboard");
      return;
    }

    navigate("/subscription");
  };

  useEffect(() => {
    const check = async () => {
      const { data } = await supabase.auth.getUser();
      if (data.user) {
        navigate("/seller-dashboard", { replace: true });
      } else {
        setLoading(false);
      }
    };

    check();
  }, [navigate]);

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center">Loading...</div>;
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Dashboard Access</CardTitle>
          <CardDescription>Choose your dashboard.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button className="w-full" onClick={openSellerFlow}>
            Seller Dashboard
          </Button>
          <Button className="w-full" variant="outline" onClick={() => navigate("/creator-dashboard")}>
            Creator Dashboard
          </Button>
        </CardContent>
      </Card>
    </main>
  );
};

export default Index;
