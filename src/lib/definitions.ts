export type UserRole = 'Alumni' | 'Student' | 'Administrator';

export type BaseUser = {
  id: string;
  username: string;
  password?: string;
  email: string;
  role: UserRole;
  avatar: string;
  connections: string[];
  numericId: string;
};

export type Alumni = BaseUser & {
  role: 'Alumni';
  phone: string;
  currentCompany: string;
  currentCity: string;
  passingYear: number;
  designation: string;
  branch: string;
};

export type Student = BaseUser & {
  role: 'Student';
  rollNo: string;
  department: string;
  passingYear: number;
};

export type Administrator = BaseUser & {
  role: 'Administrator';
  rollNo: string; // Using rollNo as professor ID
  department: string;
  designation: string;
};

export type User = Alumni | Student | Administrator;

export type Announcement = {
  id: string;
  title: string;
  content: string;
  author: string;
  date: string;
  type: 'Event' | 'Internship' | 'General';
};

export type PublicChatMessage = {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  title: string;
  content: string;
  timestamp: string;
};

export type PrivateChatMessage = {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
};
