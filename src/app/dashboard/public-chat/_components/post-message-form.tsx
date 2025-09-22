'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { useEffect, useRef } from 'react';
import { postPublicMessage } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? 'Posting...' : 'Post Message'}
    </Button>
  );
}

export function PostMessageForm() {
  const [state, dispatch] = useActionState(postPublicMessage, undefined);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.message === 'Message posted') {
      toast({
        title: 'Success',
        description: 'Your message has been posted.',
      });
      formRef.current?.reset();
    } else if (state?.message) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <form ref={formRef} action={dispatch} className="space-y-4">
        <h3 className="text-lg font-medium">Start a Conversation</h3>
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input id="title" name="title" placeholder="What's the topic?" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="content">Message</Label>
        <Textarea id="content" name="content" placeholder="Share your thoughts with the community..." required />
      </div>
      <div className="flex justify-end">
        <SubmitButton />
      </div>
    </form>
  );
}
