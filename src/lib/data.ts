import type { User, Alumni, Student, Administrator, Announcement, PublicChatMessage, PrivateChatMessage } from './definitions';

const alumniRaw = [
  { id: 7101, name: "Pooja Sethi", year: 2007, status: "UX Designer", branch: "Computer Science" },
  { id: 18102, name: "Kabir Singh", year: 2018, status: "Software Developer", branch: "Information Technology" },
  { id: 20103, name: "Meera Kaur", year: 2020, status: "Healthcare Professional", branch: "Biotechnology" },
  { id: 20104, name: "Ananya Sharma", year: 2020, status: "Marketing Specialist", branch: "Business Administration" },
  { id: 14105, name: "Kabir Garg", year: 2014, status: "Product Manager", branch: "Mechanical Engineering" },
  { id: 7106, name: "Kartik Sethi", year: 2007, status: "UX Designer", branch: "Computer Science" },
  { id: 7107, name: "Simran Gupta", year: 1990, status: "Healthcare Professional", branch: "Biotechnology" },
  { id: 7108, name: "Pooja Shah", year: 2016, status: "Civil Engineer", branch: "Civil Engineering" },
  { id: 7109, name: "Sameer Sharma", year: 2004, status: "Marketing Specialist", branch: "Business Administration" },
  { id: 7110, name: "Deepak Verma", year: 2007, status: "Product Manager", branch: "Mechanical Engineering" },
  { id: 7111, name: "Simran Shah", year: 2007, status: "Civil Engineer", branch: "Civil Engineering" },
  { id: 7112, name: "Ananya Yadav", year: 2012, status: "Research Scientist", branch: "Biotechnology" },
  { id: 7113, name: "Kartik Verma", year: 2005, status: "Research Scientist", branch: "Computer Science" },
  { id: 7114, name: "Deepak Sethi", year: 1990, status: "Software Developer", branch: "Information Technology" },
  { id: 7115, name: "Meera Yadav", year: 1999, status: "Research Scientist", branch: "Biotechnology" },
  { id: 7116, name: "Aisha Shah", year: 1994, status: "Entrepreneur", branch: "Business Administration" },
  { id: 7117, name: "Simran Gupta", year: 2007, status: "UX Designer", branch: "Computer Science" },
  { id: 7118, name: "Aisha Kaur", year: 1996, status: "Civil Engineer", branch: "Civil Engineering" },
  { id: 7119, name: "Rahul Sharma", year: 1996, status: "Software Developer", branch: "Information Technology" },
  { id: 7120, name: "Rahul Kaur", year: 2002, status: "Teacher", branch: "Education" },
  { id: 7121, name: "Meera Verma", year: 2009, status: "Product Manager", branch: "Mechanical Engineering" },
  { id: 7122, name: "Aisha Verma", year: 1994, status: "Marketing Specialist", branch: "Business Administration" },
  { id: 7123, name: "Meera Sharma", year: 1993, status: "Financial Analyst", branch: "Finance" },
  { id: 7124, name: "Ananya Shah", year: 1998, status: "Product Manager", branch: "Mechanical Engineering" },
  { id: 7125, name: "Pooja Yadav", year: 2005, status: "Financial Analyst", branch: "Finance" },
  { id: 7126, name: "Deepak Verma", year: 2000, status: "Civil Engineer", branch: "Civil Engineering" },
  { id: 7127, name: "Rahul Singh", year: 2006, status: "Financial Analyst", branch: "Finance" },
  { id: 7128, name: "Simran Garg", year: 1995, status: "Research Scientist", branch: "Biotechnology" },
  { id: 7129, name: "Deepak Verma", year: 1991, status: "Software Developer", branch: "Information Technology" },
  { id: 7130, name: "Deepak Sharma", year: 2020, status: "Civil Engineer", branch: "Civil Engineering" },
  { id: 7131, name: "Pooja Sharma", year: 1994, status: "Teacher", branch: "Education" },
  { id: 7132, name: "Simran Garg", year: 1996, status: "Healthcare Professional", branch: "Biotechnology" },
  { id: 7133, name: "Aisha Singh", year: 2018, status: "Entrepreneur", branch: "Business Administration" },
  { id: 7134, name: "Kartik Garg", year: 2013, status: "Software Developer", branch: "Information Technology" },
  { id: 7135, name: "Deepak Singh", year: 1995, status: "Marketing Specialist", branch: "Business Administration" },
  { id: 7136, name: "Simran Sharma", year: 1999, status: "Entrepreneur", branch: "Business Administration" },
  { id: 7137, name: "Rahul Gupta", year: 2006, status: "Research Scientist", branch: "Biotechnology" },
  { id: 7138, name: "Kartik Verma", year: 2006, status: "Software Developer", branch: "Information Technology" },
  { id: 7139, name: "Pooja Sharma", year: 2021, status: "Financial Analyst", branch: "Finance" },
  { id: 7140, name: "Ananya Gupta", year: 1990, status: "Teacher", branch: "Education" },
  { id: 7141, name: "Meera Malik", year: 2005, status: "Product Manager", branch: "Mechanical Engineering" },
  { id: 7142, name: "Aisha Verma", year: 2007, status: "Product Manager", branch: "Mechanical Engineering" },
  { id: 7143, name: "Pooja Malik", year: 2008, status: "Software Developer", branch: "Information Technology" },
  { id: 7144, name: "Deepak Garg", year: 2000, status: "Research Scientist", branch: "Biotechnology" },
  { id: 7145, name: "Kabir Garg", year: 2019, status: "Research Scientist", branch: "Biotechnology" },
  { id: 7146, name: "Meera Sharma", year: 2007, status: "Healthcare Professional", branch: "Biotechnology" },
  { id: 7147, name: "Sameer Kaur", year: 2018, status: "Marketing Specialist", branch: "Business Administration" },
  { id: 7148, name: "Simran Singh", year: 1996, status: "Civil Engineer", branch: "Civil Engineering" },
  { id: 7149, name: "Aisha Garg", year: 2001, status: "Civil Engineer", branch: "Civil Engineering" },
  { id: 7150, name: "Aisha Garg", year: 2009, status: "Teacher", branch: "Education" }
];

const studentsRaw = [
    { id: "75893", name: "Hamza", password: "h@75893" },
    { id: "71234", name: "Ayesha", password: "a@71234" },
    { id: "78562", name: "Fatima", password: "f@78562" },
    { id: "79011", name: "Omar", password: "o@79011" },
    { id: "73456", name: "Zainab", password: "z@73456" },
    { id: "76789", name: "Bilal", password: "b@76789" },
    { id: "72345", name: "Sana", password: "s@72345" },
    { id: "74567", name: "Imran", password: "i@74567" },
    { id: "78901", name: "Layla", password: "l@78901" },
    { id: "70123", name: "Nida", password: "n@70123" },
    { id: "75678", name: "Usman", password: "u@75678" },
    { id: "71012", name: "Hira", password: "h@71012" },
    { id: "73579", name: "Junaid", password: "j@73579" },
    { id: "78024", name: "Kiran", password: "k@78024" },
    { id: "79513", name: "Ali", password: "a@79513" },
    { id: "70864", name: "Zara", password: "z@70864" },
    { id: "72195", name: "Saad", password: "s@72195" },
    { id: "74386", name: "Maryam", password: "m@74386" },
    { id: "76541", name: "Ahmed", password: "a@76541" },
    { id: "78762", name: "Mona", password: "m@78762" },
    { id: "70321", name: "Rizwan", password: "r@70321" },
    { id: "71452", name: "Amna", password: "a@71452" },
    { id: "72683", name: "Fahad", password: "f@72683" },
    { id: "73914", name: "Asad", password: "a@73914" },
    { id: "74145", name: "Farah", password: "f@74145" },
    { id: "75276", name: "Iqbal", password: "i@75276" },
    { id: "76407", name: "Sajid", password: "s@76407" },
    { id: "77538", name: "Saira", password: "s@77538" },
    { id: "78669", name: "Naseem", password: "n@78669" },
    { id: "79800", name: "Rabia", password: "r@79800" },
    { id: "70931", name: "Sameer", password: "s@70931" },
    { id: "71062", name: "Shehzad", password: "s@71062" },
    { id: "72193", name: "Tahir", password: "t@72193" },
    { id: "73324", name: "Uzma", password: "u@73324" },
    { id: "74455", name: "Waqas", password: "w@74455" },
    { id: "75586", name: "Yasir", password: "y@75586" },
    { id: "76717", name: "Zeeshan", password: "z@76717" },
    { id: "77848", name: "Alina", password: "a@77848" },
    { id: "78979", name: "Daniyal", password: "d@78979" },
    { id: "79110", name: "Ehsan", password: "e@79110" },
    { id: "70241", name: "Faiza", password: "f@70241" },
    { id: "71372", name: "Hammad", password: "h@71372" },
    { id: "72503", name: "Ibrahim", password: "i@72503" },
    { id: "73634", name: "Javeria", password: "j@73634" },
    { id: "74765", name: "Kamran", password: "k@74765" },
    { id: "75896", name: "Lubna", password: "l@75896" },
    { id: "76027", name: "Mahmood", password: "m@76027" },
    { id: "77158", name: "Noman", password: "n@77158" },
    { id: "78289", name: "Sohail", password: "s@78289" },
    { id: "79420", name: "Umar", password: "u@79420" },
];

const adminsRaw = [
    { name: "Srinivas Rao", id: "120017", password: "S@120017" },
    { name: "Aman Guptha", id: "120018", password: "A@120018" },
    { name: "Venkat Raman", id: "120019", password: "V@120019" },
];

const createUsers = (): User[] => {
  const users: User[] = [];

  alumniRaw.forEach((alum, index) => {
    const user: Alumni = {
      id: `alumni-${alum.id}`,
      username: alum.name,
      numericId: alum.id.toString(),
      email: `${alum.name.toLowerCase().replace(' ', '.')}@example.com`,
      password: `${alum.name[0]}@${alum.id}`,
      role: 'Alumni',
      phone: `+1-555-010${index}`,
      currentCompany: `Tech Corp ${index + 1}`,
      currentCity: ['New York', 'San Francisco', 'London', 'Berlin'][index % 4],
      passingYear: alum.year,
      designation: alum.status,
      branch: alum.branch,
      avatar: `https://picsum.photos/seed/user${index + 1}/200/200`,
      connections: [],
    };
    users.push(user);
  });

  studentsRaw.forEach((stud, index) => {
    const user: Student = {
      id: `student-${stud.id}`,
      username: stud.name,
      numericId: stud.id,
      email: `${stud.name.toLowerCase().replace(' ', '.')}@university.edu`,
      password: stud.password,
      role: 'Student',
      rollNo: stud.id,
      department: "Computer Science",
      passingYear: 2024,
      avatar: `https://picsum.photos/seed/stud${index + 1}/200/200`,
      connections: [],
    };
    users.push(user);
  });
  
  adminsRaw.forEach((admin, index) => {
    const user: Administrator = {
      id: `admin-${admin.id}`,
      username: admin.name,
      numericId: admin.id,
      email: `${admin.name.toLowerCase().replace(' ', '')}@university.edu`,
      password: admin.password,
      role: 'Administrator',
      rollNo: admin.id,
      department: 'Administration',
      designation: 'Professor',
      avatar: `https://picsum.photos/seed/admin${index + 1}/200/200`,
      connections: [],
    };
    users.push(user);
  });

  // Create connections
  users.forEach(user => {
    const potentialConnections = users.filter(u => u.id !== user.id);
    const numConnections = Math.floor(Math.random() * 5) + 1;
    for (let i = 0; i < numConnections; i++) {
      const randomConnection = potentialConnections[Math.floor(Math.random() * potentialConnections.length)];
      if (randomConnection && !user.connections.includes(randomConnection.id)) {
        user.connections.push(randomConnection.id);
      }
    }
  });

  return users;
};

export const users: User[] = createUsers();

export const announcements: Announcement[] = [
    { id: '1', title: 'Annual Alumni Meet 2024', content: 'Join us for the annual alumni meet on December 20th, 2024. It will be a great opportunity to network and reconnect with old friends.', author: 'Srinivas Rao', date: '2024-10-15', type: 'Event' },
    { id: '2', title: 'Internship at Google', content: 'Google is hiring summer interns for software development roles. Final year students are encouraged to apply.', author: 'Aman Guptha', date: '2024-10-12', type: 'Internship' },
    { id: '3', title: 'New Library Wing Opening', content: 'The new library wing with state-of-the-art facilities is now open to all students and faculty.', author: 'Venkat Raman', date: '2024-10-10', type: 'General' },
];

export const publicChatMessages: PublicChatMessage[] = [
    { id: 'pc1', userId: users[0].id, username: users[0].username, avatar: users[0].avatar, title: 'Job opportunities in UX', content: 'Anyone knows about any good job openings for experienced UX designers? Looking for a change.', timestamp: '2024-10-28T10:00:00Z' },
    { id: 'pc2', userId: users[1].id, username: users[1].username, avatar: users[1].avatar, title: 'Thoughts on new AI models?', content: 'The pace of AI development is staggering. What are your thoughts on the latest models and their impact on software engineering?', timestamp: '2024-10-28T10:05:00Z' },
    { id: 'pc3', userId: users.find(u => u.role === 'Student')?.id || '', username: users.find(u => u.role === 'Student')?.username || '', avatar: users.find(u => u.role === 'Student')?.avatar || '', title: 'Need guidance for final year project', content: 'I am a final year CSE student and looking for some innovative ideas for my final year project. Any suggestions from alumni would be greatly appreciated!', timestamp: '2024-10-28T10:10:00Z' },
];

export let privateChatMessages: PrivateChatMessage[] = [
    { id: 'pm1', senderId: users[0].id, receiverId: users[4].id, content: 'Hey Kabir, long time no see! How are you doing?', timestamp: '2024-10-27T14:00:00Z' },
    { id: 'pm2', senderId: users[4].id, receiverId: users[0].id, content: 'Pooja! I am doing great. Working as a PM at a startup. What about you?', timestamp: '2024-10-27T14:01:00Z' },
];

// Data access functions
export const getUserById = (id: string) => users.find(user => user.id === id);
export const getConnectionsForUser = (userId: string) => {
    const user = getUserById(userId);
    if (!user) return [];
    return user.connections.map(connId => getUserById(connId)).filter(Boolean) as User[];
};

export const getPrivateMessages = (user1Id: string, user2Id: string) => {
    return privateChatMessages.filter(
        msg => (msg.senderId === user1Id && msg.receiverId === user2Id) || (msg.senderId === user2Id && msg.receiverId === user1Id)
    ).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
};
