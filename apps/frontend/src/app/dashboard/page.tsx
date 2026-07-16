"use client";

import { useState } from "react";
import { useAuth } from "@/providers/AuthProvider";
import { testAiConnection } from "@/services/auth";
import { useRouter } from "next/navigation";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export default function DashboardPage() {
  const { state } = useAuth();
  const router = useRouter();
  const [connectionMessage, setConnectionMessage] = useState("");
  const [isCheckingConnection, setIsCheckingConnection] = useState(false);

  const handleConnectionTest = async () => {
    try {
      setIsCheckingConnection(true);
      setConnectionMessage("");
      const response = await testAiConnection();
      setConnectionMessage(response.data?.message ?? "AI Engine Connected");
    } catch {
      setConnectionMessage("Connection test failed");
    } finally {
      setIsCheckingConnection(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">
          Welcome back, {state.user?.firstName}!
        </h1>
        <p className="text-neutral-500 mt-1">
          Let's continue your career journey today.
        </p>
      </div>

      <Card className="p-6">
        <h2 className="text-lg font-semibold text-neutral-900 mb-4">Your Profile</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-neutral-500">Current Stage</label>
            <p className="text-base font-medium text-neutral-900">
              {state.profile?.currentStage}
            </p>
          </div>
          <div>
            <label className="text-sm text-neutral-500">Assessment Status</label>
            <p className="text-base font-medium text-neutral-900">
              {state.profile?.assessmentStatus}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-4">
          {state.profile?.assessmentStatus !== "completed" ? (
            <Button onClick={() => router.push("/dashboard/assessment")}>
              Start Assessment
            </Button>
          ) : (
            <Button onClick={() => router.push("/dashboard/results")}>
              View Results
            </Button>
          )}

          <Button
            variant="outline"
            onClick={handleConnectionTest}
            disabled={isCheckingConnection}
          >
            {isCheckingConnection ? "Checking..." : "Test MS1 → MS2 Connection"}
          </Button>

          {connectionMessage ? (
            <div className="mt-4 w-full rounded-xl border border-green-200 bg-green-50 p-4 text-green-800 font-medium">
              {connectionMessage}
            </div>
          ) : null}
        </div>
      </Card>
    </div>
  );
}
