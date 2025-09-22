"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import type { UserRole } from "@/lib/definitions";

interface LoginFormProps {
  userType: UserRole;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? "Logging in..." : "Login"}
    </Button>
  );
}

export function LoginForm({ userType }: LoginFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [state, dispatch] = useActionState(login, undefined);

  useEffect(() => {
    if (state?.errors?.server) {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: state.errors.server.join(", "),
      });
    }
    if(state?.message === 'Login successful') {
        router.push('/dashboard');
    }
  }, [state, toast, router]);
  
  const idLabel = userType === 'Alumni' ? 'Email' : 'Email or ID';
  
  const getPlaceholder = () => {
    switch (userType) {
      case 'Alumni':
        return 'eg: pooja.sethi@example.com';
      case 'Student':
        return 'eg: ruttala@university.edu or 24CE2609';
      case 'Administrator':
        return 'eg: srinivasrao@university.edu or 120017';
      default:
        return 'your.email@example.com or ID';
    }
  }

  return (
    <form action={dispatch} className="space-y-4">
       <Input type="hidden" name="userType" value={userType} />
      <div className="space-y-2">
        <Label htmlFor="emailOrId">{idLabel}</Label>
        <Input
          id="emailOrId"
          name="emailOrId"
          type="text"
          placeholder={getPlaceholder()}
          required
        />
        {state?.errors?.emailOrId && (
          <p className="text-sm font-medium text-destructive">{state.errors.emailOrId[0]}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input id="password" name="password" type="password" placeholder="password123" required />
        {state?.errors?.password && (
          <p className="text-sm font-medium text-destructive">{state.errors.password[0]}</p>
        )}
      </div>
      <SubmitButton />
      {state?.errors?.server && (
        <p className="text-sm font-medium text-destructive text-center">{state.errors.server[0]}</p>
      )}
    </form>
  );
}
