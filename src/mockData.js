// src/mockData.js

// Users
export const students = [
  { id: 'S001', rollNo: 'CSE001', name: 'Arjun Kumar', dept: 'CSE', year: '3rd', section: 'A', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d' },
  { id: 'S002', rollNo: 'CSE002', name: 'Priya Sharma', dept: 'CSE', year: '3rd', section: 'A', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' },
  { id: 'S003', rollNo: 'CSE003', name: 'Kiran M', dept: 'CSE', year: '3rd', section: 'A', avatar: 'https://i.pravatar.cc/150?u=a04258114e29026702d' },
  { id: 'S004', rollNo: 'CSE004', name: 'Ravi Prasad', dept: 'CSE', year: '3rd', section: 'A', avatar: 'https://i.pravatar.cc/150?u=a048581f4e29026701d' },
  { id: 'S005', rollNo: 'CSE005', name: 'Deepa R', dept: 'CSE', year: '3rd', section: 'A', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026304d' },
];

export const mentors = [
  { id: 'M001', empId: 'M-101', name: 'Dr. Priya', type: 'Coding', studentsCount: 68, avgScore: 72, tasksAssigned: 24, avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026705d' },
  { id: 'M002', empId: 'M-102', name: 'Mr. Rajan', type: 'Aptitude', studentsCount: 68, avgScore: 69, tasksAssigned: 18, avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026706d' },
];

export const officers = [
  { id: 'O001', empId: 'PO-001', name: 'Ms. Kavitha', role: 'Placement Officer' }
];

export const currentUser = students[2]; // Kiran M as per prompt highlight

// Academics
export const codingProblems = [
  { id: 'P001', number: '001', title: 'Two Sum', difficulty: 'Easy', topic: 'Arrays', status: 'Solved' },
  { id: 'P002', number: '002', title: 'Reverse Linked List', difficulty: 'Medium', topic: 'LinkedList', status: 'Solved' },
  { id: 'P003', number: '003', title: 'Binary Tree Level Order Traversal', difficulty: 'Medium', topic: 'Trees', status: 'Pending' },
  { id: 'P004', number: '004', title: 'Longest Substring Without Repeating Characters', difficulty: 'Hard', topic: 'Strings', status: 'Unsolved' },
  { id: 'P005', number: '005', title: 'Coin Change', difficulty: 'Hard', topic: 'DP', status: 'Unsolved' },
  { id: 'P006', number: '006', title: 'Merge Intervals', difficulty: 'Medium', topic: 'Arrays', status: 'Solved' },
  { id: 'P007', number: '007', title: 'Valid Parentheses', difficulty: 'Easy', topic: 'Stacks', status: 'Solved' },
  { id: 'P008', number: '008', title: 'Course Schedule', difficulty: 'Medium', topic: 'Graphs', status: 'Pending' },
];

export const aptitudeQuestions = [
  { id: 'Q001', text: 'A train 120 meters long is running with a speed of 60 km/hr. In what time will it pass a boy who is running at 6 km/hr in the direction opposite to that in which the train is going?', options: ['6.54 sec', '44.32 sec', '55 sec', '30.2 sec'], correct: '6.54 sec', topic: 'Time & Distance' },
  { id: 'Q002', text: 'Find the greatest number that will divide 43, 91 and 183 so as to leave the same remainder in each case.', options: ['4', '7', '9', '13'], correct: '4', topic: 'HCF & LCM' },
];

export const companies = [
  { id: 'C001', name: 'TCS', process: 'Written Test → Technical Interview → HR Interview', package: '3.36 LPA', difficulty: 'Moderate', hiringMode: 'Mass Recruitment (NQT)', logo: 'https://logo.clearbit.com/tcs.com' },
  { id: 'C002', name: 'Infosys', process: 'Online Test → Technical Interview → HR Interview', package: '3.6 LPA', difficulty: 'Moderate', hiringMode: 'Mass Recruitment', logo: 'https://logo.clearbit.com/infosys.com' },
  { id: 'C003', name: 'Zoho', process: 'Aptitude → Programming → Advanced Programming → Technical HR → General HR', package: '6.5 LPA', difficulty: 'Hard', hiringMode: 'Product Based', logo: 'https://logo.clearbit.com/zoho.com' },
  { id: 'C004', name: 'Cognizant', process: 'Aptitude → Technical → HR', package: '4.0 LPA', difficulty: 'Moderate', hiringMode: 'Mass Recruitment', logo: 'https://logo.clearbit.com/cognizant.com' },
  { id: 'C005', name: 'Google', process: 'Phone Screen → 4x Technical → Googlyness', package: '32 LPA', difficulty: 'Very Hard', hiringMode: 'Product Based', logo: 'https://logo.clearbit.com/google.com' },
];

export const events = [
  { id: 'E001', title: 'TCS NQT Drive', date: 'Jun 25, 2026', type: 'Placement' },
  { id: 'E002', title: 'Zoho Coding Contest', date: 'Jun 28, 2026', type: 'Contest' },
  { id: 'E003', title: 'Resume Workshop', date: 'Jul 2, 2026', type: 'Workshop' },
  { id: 'E004', title: 'Infosys Mock Test', date: 'Jul 5, 2026', type: 'Test' },
];

export const homeworks = [
  { id: 'HW001', title: 'Arrays & Strings Problem Set', assignedBy: 'Dr. Priya', type: 'Coding', due: 'Tomorrow', status: 'Pending', points: 10 },
  { id: 'HW002', title: 'Logical Reasoning Mock Test', assignedBy: 'Mr. Rajan', type: 'Aptitude', due: 'Submitted', status: 'Submitted', score: '8/10', feedback: 'Good work on syllogisms!' },
  { id: 'HW003', title: 'HR Interview Prep', assignedBy: 'Ms. Kavitha', type: 'Communication', due: 'Jun 22, 2026', status: 'Pending', points: 5 },
];

export const leaderboard = [
  { rank: 1, name: 'Arjun Kumar', score: 94, coding: 95, aptitude: 91, attendance: 98, isSelf: false },
  { rank: 2, name: 'Priya Sharma', score: 91, coding: 88, aptitude: 94, attendance: 96, isSelf: false },
  { rank: 3, name: 'Ravi Prasad', score: 89, coding: 90, aptitude: 86, attendance: 94, isSelf: false },
  { rank: 12, name: 'Kiran M', score: 74, coding: 72, aptitude: 78, attendance: 91, isSelf: true },
];

export const forumPosts = [
  { id: 'F001', title: 'How to approach DP on Trees?', author: 'Arjun Kumar', replies: 12, time: '3h ago', status: 'SOLVED', tag: 'Coding Doubts' },
  { id: 'F002', title: 'TCS NQT Exam Pattern 2026 - Tips?', author: 'Priya S', replies: 5, time: '1d ago', status: 'OPEN', tag: 'General' },
];

// Generate 365 days of mock activity for heatmap
const generateHeatmap = () => {
  const data = [];
  const today = new Date('2026-06-18');
  for (let i = 0; i < 365; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - (365 - i));
    // Random intensity 0-4
    const count = Math.random() > 0.4 ? Math.floor(Math.random() * 5) : 0;
    data.push({
      date: date.toISOString().split('T')[0],
      count,
    });
  }
  return data;
};

export const codingHeatmap = generateHeatmap();

export const placementStats = {
  readiness: {
    CSE: 84,
    IT: 76,
    ECE: 68,
    MECH: 52,
  },
  drives: [
    { company: 'TCS NQT', date: 'Jun 15', applied: 234, shortlisted: 89, selected: 45 },
    { company: 'Infosys', date: 'Jun 10', applied: 180, shortlisted: 67, selected: 28 },
    { company: 'Zoho', date: 'Jun 5', applied: 45, shortlisted: 22, selected: 18 },
  ]
};
