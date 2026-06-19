import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";

const TemplatePage = () => {
  const { templateId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const guard = async () => {
      const { data } = await supabase.auth.getUser();
      const user = data.user;

      if (!user) {
        navigate("/login", { replace: true });
        return;
      }

      const { data: subscription } = await supabase
        .from("seller_subscriptions")
        .select("is_subscribed")
        .eq("user_id", user.id)
        .maybeSingle();

      if (!subscription?.is_subscribed) {
        navigate("/subscription", { replace: true });
        return;
      }

      setLoading(false);
    };

    guard();
  }, [navigate]);

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center">Loading template...</div>;
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle>Template: {templateId}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">This template is now visible because the seller is subscribed.</p>
          <Button onClick={() => navigate("/seller-dashboard")}>Back to seller dashboard</Button>
        </CardContent>
      </Card>
    </main>
  );
};

export default TemplatePage;