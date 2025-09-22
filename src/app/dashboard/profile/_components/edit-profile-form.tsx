'use client';

import { useActionState, useFormStatus } from 'react-dom';
import { useEffect, useRef } from 'react';
import { updateUserProfile } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { DialogClose } from '@/components/ui/dialog';
import type { User } from '@/lib/definitions';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Saving...' : 'Save Changes'}
    </Button>
  );
}

export function EditProfileForm({ user }: { user: User }) {
  const [state, dispatch] = useActionState(updateUserProfile, undefined);
  const { toast } = useToast();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (state?.message === 'Profile updated successfully') {
      toast({
        title: 'Success',
        description: 'Your profile has been updated.',
      });
      closeRef.current?.click();
    } else if (state?.message) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <>
      <form action={dispatch} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" defaultValue={user.email} />
        </div>
        {user.role === 'Alumni' && (
          <>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" name="phone" defaultValue={user.phone} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="currentCompany">Current Company</Label>
              <Input id="currentCompany" name="currentCompany" defaultValue={user.currentCompany} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="designation">Designation</Label>
              <Input id="designation" name="designation" defaultValue={user.designation} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="currentCity">Current City</Label>
              <Input id="currentCity" name="currentCity" defaultValue={user.currentCity} />
            </div>
          </>
        )}
        {user.role === 'Student' && (
          <div className="space-y-2">
            <Label htmlFor="department">Department</Label>
            <Input id="department" name="department" defaultValue={user.department} />
          </div>
        )}
        <div className="flex justify-end">
          <SubmitButton />
        </div>
      </form>
      <DialogClose ref={closeRef} className="hidden" />
    </>
  );
}
