"use client";

import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import { login } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import type { UserRole } from "@/lib/definitions";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? "Logging in..." : "Login"}
    </Button>
  );
}

export function LoginForm() {
  const { toast } = useToast();
  const [state, dispatch] = useActionState(login, undefined);
  const [userType, setUserType] = useState<UserRole>('Alumni');

  useEffect(() => {
    if (state?.message) {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: state.message,
      });
    }
  }, [state, toast]);
  
  const idLabel = 'ID';
  
  const getPlaceholder = () => {
    switch (userType) {
      case 'Alumni':
        return 'eg: 7101';
      case 'Student':
        return 'eg: 75893';
      case 'Administrator':
        return 'eg: 120017';
      default:
        return 'Enter your ID';
    }
  }
  
  const getPasswordPlaceholder = () => {
    switch (userType) {
        case 'Alumni':
            return 'eg: P@7101';
        case 'Student':
            return 'eg: h@75893';
        case 'Administrator':
            return 'eg: S@120017';
        default:
            return 'Enter your password';
    }
  }

  return (
    <form action={dispatch} className="space-y-4">
      <div className="space-y-2">
        <Label>I am a...</Label>
        <RadioGroup
            value={userType}
            onValueChange={(value) => setUserType(value as UserRole)}
            className="grid grid-cols-3 gap-4"
        >
            <div className="flex items-center space-x-2">
                <RadioGroupItem value="Alumni" id="r-alumni" />
                <Label htmlFor="r-alumni">Alumni</Label>
            </div>
            <div className="flex items-center space-x-2">
                <RadioGroupItem value="Administrator" id="r-admin" />
                <Label htmlFor="r-admin">Admin</Label>
            </div>
            <div className="flex items-center space-x-2">
                <RadioGroupItem value="Student" id="r-student" />
                <Label htmlFor="r-student">Student</Label>
            </div>
        </RadioGroup>
      </div>

       <Input type="hidden" name="userType" value={userType} />
      <div className="space-y-2">
        <Label htmlFor="id">{idLabel}</Label>
        <Input
          id="id"
          name="id"
          type="text"
          placeholder={getPlaceholder()}
          required
        />
        {state?.errors?.id && (
          <p className="text-sm font-medium text-destructive">{state.errors.id[0]}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input id="password" name="password" type="password" placeholder={getPasswordPlaceholder()} required />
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
