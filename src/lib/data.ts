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
];

const studentsRaw = [
    { id: "24CE2609", name: "RUTTALA SATYA VARAHA GOPI CHANDU", year: 2024, branch: "B.Tech. Civil Engineering" },
    { id: "24CE3131", name: "TANGULA PRAVEEN KUMAR", year: 2024, branch: "B.Tech. Civil Engineering" },
    { id: "24CE2268", name: "EJJUROTHU NAVYA SRI", year: 2024, branch: "B.Tech. Computer Science Engineering" },
    { id: "24CE2300", name: "SABBAVARAPU MANASA", year: 2024, branch: "B.Tech. Computer Science Engineering" },
    { id: "24CE2329", name: "BURIDI MITRA", year: 2024, branch: "B.Tech. Computer Science Engineering" },
];

const adminsRaw = [
    { name: "Srinivas Rao", id: "120017", password: "S@120017" },
    { name: "Paul Douglas", id: "120018", password: "P@120018" },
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
      email: `${stud.name.toLowerCase().split(' ')[0]}@university.edu`,
      password: 'password123',
      role: 'Student',
      rollNo: stud.id,
      department: stud.branch.replace('B.Tech. ', ''),
      passingYear: stud.year,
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
    { id: '2', title: 'Internship at Google', content: 'Google is hiring summer interns for software development roles. Final year students are encouraged to apply.', author: 'Paul Douglas', date: '2024-10-12', type: 'Internship' },
    { id: '3', title: 'New Library Wing Opening', content: 'The new library wing with state-of-the-art facilities is now open to all students and faculty.', author: 'Venkat Raman', date: '2024-10-10', type: 'General' },
];

export const publicChatMessages: PublicChatMessage[] = [
    { id: 'pc1', userId: users[0].id, username: users[0].username, avatar: users[0].avatar, title: 'Job opportunities in UX', content: 'Anyone knows about any good job openings for experienced UX designers? Looking for a change.', timestamp: '2024-10-28T10:00:00Z' },
    { id: 'pc2', userId: users[1].id, username: users[1].username, avatar: users[1].avatar, title: 'Thoughts on new AI models?', content: 'The pace of AI development is staggering. What are your thoughts on the latest models and their impact on software engineering?', timestamp: '2024-10-28T10:05:00Z' },
    { id: 'pc3', userId: users[8].id, username: users[8].username, avatar: users[8].avatar, title: 'Need guidance for final year project', content: 'I am a final year CSE student and looking for some innovative ideas for my final year project. Any suggestions from alumni would be greatly appreciated!', timestamp: '2024-10-28T10:10:00Z' },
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
