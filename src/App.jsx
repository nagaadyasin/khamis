 import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useAuthStore, useLoginMutation } from "./store/useAuthStore";

const App = () => {
  const { email, password, setEmail, setPassword, userData } = useAuthStore();
  const { mutate: login, isPending, isError } = useLoginMutation();

  return (
    <div className="flex justify-center items-center h-screen">
      <Card className="w-[350px]">
        <CardHeader>
          <CardTitle className="text-center">Login</CardTitle>
        </CardHeader>

        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label>Email</Label>
            <Input
              type="text"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label>Password</Label>
            <Input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {isError && <p className="text-red-500 text-sm">Login failed.</p>}

          <Button onClick={() => login()} disabled={isPending}>
            {isPending ? "Logging in..." : "Login"}
          </Button>

          {userData && (
            <div className="text-center mt-4">
              <p className="font-semibold">Welcome {userData.name}</p>
              <p className="text-sm text-gray-600">{userData.email}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default App;
