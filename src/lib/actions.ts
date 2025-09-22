'use server';

import { z } from 'zod';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

import { users, announcements, publicChatMessages, privateChatMessages } from './data';
import { getSession } from './auth';
import type { UserRole, Student, Administrator } from './definitions';

const loginSchema = z.object({
  emailOrId: z.string().min(1, { message: 'This field is required.' }),
  password: z.string().min(1, { message: 'Password is required.' }),
  userType: z.enum(['Alumni', 'Administrator', 'Student']),
});

type LoginState = {
  errors?: {
    emailOrId?: string[];
    password?: string[];
    server?: string[];
  };
  message?: string | null;
};

export async function login(prevState: LoginState, formData: FormData): Promise<LoginState> {
  const validatedFields = loginSchema.safeParse({
    emailOrId: formData.get('emailOrId'),
    password: formData.get('password'),
    userType: formData.get('userType'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Invalid fields. Please check your input.',
    };
  }

  const { emailOrId, password, userType } = validatedFields.data;

  const user = users.find(u => {
    if (u.role !== userType) return false;
    
    const submittedIdentifier = emailOrId.toLowerCase();

    if (u.role === 'Alumni') {
        return u.email.toLowerCase() === submittedIdentifier;
    }
    
    if (u.role === 'Student' || u.role === 'Administrator') {
        const studentOrAdmin = u as Student | Administrator;
        return studentOrAdmin.email.toLowerCase() === submittedIdentifier || studentOrAdmin.rollNo.toLowerCase() === submittedIdentifier;
    }

    return false;
  });

  if (!user || user.password !== password) {
    return {
      errors: { server: ['Invalid credentials. Please try again.'] },
      message: 'Login failed.',
    };
  }

  cookies().set('session', user.id, { httpOnly: true, path: '/' });

  // No redirect in action, middleware will handle it
  return { message: 'Login successful' };
}

export async function logout() {
  cookies().delete('session');
  redirect('/');
}

export async function createAnnouncement(prevState: any, formData: FormData) {
  const user = await getSession();
  if (user?.role !== 'Administrator') {
    return { message: 'Unauthorized' };
  }

  const newAnnouncement = {
    id: `ann-${announcements.length + 1}`,
    title: formData.get('title') as string,
    content: formData.get('content') as string,
    type: formData.get('type') as 'Event' | 'Internship' | 'General',
    author: user.username,
    date: new Date().toISOString().split('T')[0],
  };

  announcements.unshift(newAnnouncement);
  revalidatePath('/dashboard/announcements');
  return { message: 'Announcement created' };
}

export async function postPublicMessage(prevState: any, formData: FormData) {
  const user = await getSession();
  if (!user) {
    return { message: 'Unauthorized' };
  }
  
  const newMessage = {
    id: `pc-${publicChatMessages.length + 1}`,
    userId: user.id,
    username: user.username,
    avatar: user.avatar,
    title: formData.get('title') as string,
    content: formData.get('content') as string,
    timestamp: new Date().toISOString(),
  };

  publicChatMessages.unshift(newMessage);
  revalidatePath('/dashboard/public-chat');
  return { message: 'Message posted' };
}

export async function sendPrivateMessage(formData: FormData) {
  const user = await getSession();
  const receiverId = formData.get('receiverId') as string;
  const content = formData.get('content') as string;

  if (!user || !receiverId || !content) {
    return { message: 'Invalid data' };
  }

  const newMessage = {
    id: `pm-${privateChatMessages.length + 1}`,
    senderId: user.id,
    receiverId: receiverId,
    content: content,
    timestamp: new Date().toISOString(),
  };
  
  privateChatMessages.push(newMessage);
  revalidatePath(`/dashboard/chat/${receiverId}`);
  return { message: 'Message sent' };
}

export async function updateUserProfile(prevState: any, formData: FormData) {
    const user = await getSession();
    if (!user) {
        return { message: 'Unauthorized' };
    }

    const userIndex = users.findIndex(u => u.id === user.id);
    if (userIndex === -1) {
        return { message: 'User not found' };
    }

    const updatedUser = { ...users[userIndex] };

    if (updatedUser.role === 'Alumni') {
        updatedUser.currentCompany = formData.get('currentCompany') as string || updatedUser.currentCompany;
        updatedUser.designation = formData.get('designation') as string || updatedUser.designation;
        updatedUser.currentCity = formData.get('currentCity') as string || updatedUser.currentCity;
        updatedUser.phone = formData.get('phone') as string || updatedUser.phone;
    } else if (updatedUser.role === 'Student') {
        updatedUser.department = formData.get('department') as string || updatedUser.department;
    }
    
    updatedUser.email = formData.get('email') as string || updatedUser.email;
    
    users[userIndex] = updatedUser;

    revalidatePath('/dashboard/profile');
    return { message: 'Profile updated successfully' };
}
