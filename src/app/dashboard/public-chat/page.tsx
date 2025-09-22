import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { publicChatMessages } from '@/lib/data';
import { PostMessageForm } from './_components/post-message-form';
import { DashboardHeader } from '@/components/dashboard-header';

export default function PublicChatPage() {
  const getInitials = (name: string) => {
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`;
    }
    return name.substring(0, 2);
  };

  return (
    <>
      <DashboardHeader title="Public Chat" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-8">
          <Card>
            <CardContent className="p-6">
              <PostMessageForm />
            </CardContent>
          </Card>
          
          <div className="space-y-4">
            <h2 className="font-semibold text-2xl">Recent Messages</h2>
            <Accordion type="single" collapsible className="w-full">
              {publicChatMessages.map((message) => (
                <AccordionItem value={message.id} key={message.id}>
                  <AccordionTrigger className='hover:no-underline'>
                    <div className="flex items-center gap-4">
                      <Avatar>
                        <AvatarImage src={message.avatar} data-ai-hint="person portrait" />
                        <AvatarFallback>{getInitials(message.username)}</AvatarFallback>
                      </Avatar>
                      <div className="grid gap-1 text-left">
                        <p className="text-sm font-medium leading-none">{message.title}</p>
                        <p className="text-sm text-muted-foreground">by {message.username}</p>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="pl-14">{message.content}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </main>
    </>
  );
}
