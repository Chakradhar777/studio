import { getSession } from '@/lib/auth';
import { getPrivateMessages, getUserById } from '@/lib/data';
import { redirect } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send } from 'lucide-react';
import { cn } from '@/lib/utils';
import { sendPrivateMessage } from '@/lib/actions';
import { ScrollArea } from '@/components/ui/scroll-area';
import { DashboardHeader } from '@/components/dashboard-header';

export default async function PrivateChatPage({ params }: { params: { id: string } }) {
  const currentUser = await getSession();
  if (!currentUser) {
    redirect('/');
  }

  const otherUser = getUserById(params.id);
  if (!otherUser) {
    return <div>User not found.</div>;
  }

  const messages = getPrivateMessages(currentUser.id, otherUser.id);
  
  const getInitials = (name: string) => {
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`;
    }
    return name.substring(0, 2);
  };

  return (
    <div className="flex flex-col h-screen">
      <DashboardHeader title={`Chat with ${otherUser.username}`} />
      <main className="flex-1 overflow-hidden">
        <ScrollArea className="h-full p-4 md:p-6">
          <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                'flex items-end gap-2',
                message.senderId === currentUser.id ? 'justify-end' : 'justify-start'
              )}
            >
              {message.senderId !== currentUser.id && (
                <Avatar className="h-8 w-8">
                  <AvatarImage src={otherUser.avatar} data-ai-hint="person portrait" />
                  <AvatarFallback>{getInitials(otherUser.username)}</AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  'max-w-xs rounded-lg p-3 text-sm md:max-w-md',
                  message.senderId === currentUser.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted'
                )}
              >
                <p>{message.content}</p>
                 <p className={cn("text-xs mt-1", message.senderId === currentUser.id ? 'text-primary-foreground/70' : 'text-muted-foreground')}>
                    {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
              {message.senderId === currentUser.id && (
                <Avatar className="h-8 w-8">
                  <AvatarImage src={currentUser.avatar} data-ai-hint="person portrait" />
                  <AvatarFallback>{getInitials(currentUser.username)}</AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          </div>
        </ScrollArea>
      </main>
      <footer className="border-t p-4">
        <form action={sendPrivateMessage} className="flex items-center gap-2">
          <Input type="hidden" name="receiverId" value={otherUser.id} />
          <Input name="content" placeholder="Type your message..." className="flex-1" autoComplete="off" />
          <Button type="submit" size="icon">
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </footer>
    </div>
  );
}
