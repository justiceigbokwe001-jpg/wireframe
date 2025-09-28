import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";

export default function MVPPrototype() {
  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Onboarding */}
      <Card className="p-4">
        <h2 className="text-xl font-bold mb-2">Onboarding</h2>
        <p className="mb-2">Tell us your basics:</p>
        <Input placeholder="Hours of sleep last night" className="mb-2" />
        <Input placeholder="Today's workout goal" className="mb-2" />
        <Input placeholder="Nutrition goal" className="mb-2" />
        <Button className="w-full">Continue</Button>
      </Card>

      {/* Daily Adaptive Plan */}
      <Card className="p-4">
        <h2 className="text-xl font-bold mb-2">Your Daily Plan</h2>
        <CardContent>
          <p className="mb-2">Based on your sleep (5h) and yesterday’s workout, today’s plan is:</p>
          <ul className="list-disc pl-4">
            <li>Lighter workout: 20-min walk</li>
            <li>Extra 40g carbs for recovery</li>
            <li>Focus on early bedtime</li>
          </ul>
        </CardContent>
      </Card>

      {/* Logging */}
      <Card className="p-4">
        <h2 className="text-xl font-bold mb-2">Log Today</h2>
        <div className="space-y-2">
          <Button variant="outline">Log Sleep</Button>
          <Button variant="outline">Log Workout</Button>
          <Button variant="outline">Log Meal</Button>
        </div>
      </Card>

      {/* Progress & Streaks */}
      <Card className="p-4">
        <h2 className="text-xl font-bold mb-2">Your Progress</h2>
        <p>Streak: 3 days in a row 🔥</p>
        <Progress value={60} className="mt-2" />
        <p className="text-sm text-gray-500 mt-1">Goal: 5 days streak</p>
      </Card>
    </div>
  );
}
