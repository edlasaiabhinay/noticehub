export type Priority = "urgent" | "informational" | "action-required";
export type Department = "CSE" | "ECE" | "MECH" | "MBA" | "CIVIL" | "EEE" | "IT" | "All";
export type Year = "1st" | "2nd" | "3rd" | "4th" | "All";

export interface Comment {
  id: string;
  author: string;
  role: "admin" | "student";
  content: string;
  date: string;
  replies?: Comment[];
}

export interface CircularVersion {
  version: number;
  date: string;
  changes: string;
}

export interface Circular {
  id: string;
  title: string;
  content: string;
  contentHindi?: string;
  priority: Priority;
  department: Department;
  targetYear: Year;
  author: string;
  publishedDate: string;
  isRead: boolean;
  readBy: { name: string; timestamp: string }[];
  totalRecipients: number;
  attachments: { name: string; type: string; size: string }[];
  comments: Comment[];
  versions: CircularVersion[];
  template?: string;
  isArchived: boolean;
  hasDigitalSignature: boolean;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "push" | "email" | "sms" | "in-app";
  isRead: boolean;
  date: string;
  circularId?: string;
}

export interface AnalyticsData {
  department: string;
  reach: number;
  readRate: number;
  avgTimeToRead: number;
}

export const circulars: Circular[] = [
  {
    id: "c1",
    title: "End Semester Examination Schedule – May 2026",
    content: "The end semester examinations for all departments will commence from May 15, 2026. Students are required to collect their hall tickets from the examination cell by May 10. No student will be allowed to appear without a valid hall ticket.\n\n**Important Dates:**\n- Hall ticket distribution: May 8-10\n- Examinations begin: May 15\n- Examinations end: June 5\n\nAll students must carry their college ID card along with the hall ticket.",
    contentHindi: "सभी विभागों की सेमेस्टर परीक्षा 15 मई 2026 से शुरू होगी। छात्रों को 10 मई तक परीक्षा सेल से अपना हॉल टिकट लेना होगा।",
    priority: "urgent",
    department: "All",
    targetYear: "All",
    author: "Dr. R. Sharma, Controller of Examinations",
    publishedDate: "2026-02-01",
    isRead: false,
    readBy: [
      { name: "Rahul Kumar", timestamp: "2026-02-01 10:30" },
      { name: "Priya Singh", timestamp: "2026-02-01 11:15" },
    ],
    totalRecipients: 2400,
    attachments: [{ name: "Exam_Schedule_May2026.pdf", type: "pdf", size: "2.4 MB" }],
    comments: [
      {
        id: "cm1",
        author: "Rahul Kumar",
        role: "student",
        content: "Will there be any supplementary exams scheduled?",
        date: "2026-02-02",
        replies: [
          { id: "cm1r1", author: "Dr. R. Sharma", role: "admin", content: "Supplementary exams will be in July. Details will be shared later.", date: "2026-02-02", replies: [] },
        ],
      },
    ],
    versions: [
      { version: 1, date: "2026-02-01", changes: "Initial publication" },
    ],
    template: "Exam Notice",
    isArchived: false,
    hasDigitalSignature: true,
  },
  {
    id: "c2",
    title: "Annual Tech Fest 'TechNova 2026' – Call for Registrations",
    content: "The annual technical festival TechNova 2026 will be held from March 20-22. All students are invited to participate in coding competitions, hackathons, robotics challenges, and paper presentations.\n\n**Events Include:**\n- CodeStorm (Competitive Coding)\n- RoboWars\n- Paper Presentation\n- Project Expo\n- Gaming Arena\n\nRegistration deadline: March 10, 2026. Register on the college portal.",
    contentHindi: "वार्षिक तकनीकी उत्सव टेकनोवा 2026 20-22 मार्च को आयोजित किया जाएगा।",
    priority: "informational",
    department: "All",
    targetYear: "All",
    author: "Prof. A. Mehta, Event Coordinator",
    publishedDate: "2026-02-05",
    isRead: true,
    readBy: [
      { name: "Amit Verma", timestamp: "2026-02-05 09:00" },
      { name: "Sneha Patel", timestamp: "2026-02-05 09:45" },
      { name: "Vikram Joshi", timestamp: "2026-02-05 10:20" },
    ],
    totalRecipients: 2400,
    attachments: [
      { name: "TechNova_Brochure.pdf", type: "pdf", size: "5.1 MB" },
      { name: "Event_Poster.jpg", type: "image", size: "1.8 MB" },
    ],
    comments: [
      { id: "cm2", author: "Sneha Patel", role: "student", content: "Can external students also participate?", date: "2026-02-06", replies: [] },
    ],
    versions: [{ version: 1, date: "2026-02-05", changes: "Initial publication" }],
    template: "Event Notice",
    isArchived: false,
    hasDigitalSignature: false,
  },
  {
    id: "c3",
    title: "Fee Payment Deadline Extended – Semester IV",
    content: "The last date for payment of tuition fees for Semester IV has been extended to February 28, 2026. Students who fail to pay by the deadline will be charged a late fee of ₹500 per day.\n\nPayment can be made online through the student portal or at the accounts office.\n\n**Fee Structure:**\n- Tuition Fee: ₹45,000\n- Lab Fee: ₹5,000\n- Library Fee: ₹2,000\n- Development Fee: ₹3,000",
    priority: "action-required",
    department: "All",
    targetYear: "2nd",
    author: "Mr. K. Reddy, Accounts Officer",
    publishedDate: "2026-02-08",
    isRead: false,
    readBy: [{ name: "Deepa Nair", timestamp: "2026-02-08 14:00" }],
    totalRecipients: 600,
    attachments: [{ name: "Fee_Structure_SemIV.pdf", type: "pdf", size: "340 KB" }],
    comments: [],
    versions: [
      { version: 1, date: "2026-02-05", changes: "Initial publication with original deadline" },
      { version: 2, date: "2026-02-08", changes: "Deadline extended to Feb 28" },
    ],
    template: "Fee Notice",
    isArchived: false,
    hasDigitalSignature: true,
  },
  {
    id: "c4",
    title: "Workshop on Machine Learning with Python",
    content: "A 3-day workshop on Machine Learning with Python will be conducted by the CSE department from March 5-7. The workshop covers supervised learning, neural networks, and hands-on projects with real datasets.\n\nLimited seats: 60 students. Register at the CSE department office.",
    priority: "informational",
    department: "CSE",
    targetYear: "3rd",
    author: "Dr. L. Prasad, HOD CSE",
    publishedDate: "2026-02-03",
    isRead: true,
    readBy: [
      { name: "Karan Malhotra", timestamp: "2026-02-03 08:00" },
      { name: "Ananya Gupta", timestamp: "2026-02-03 09:30" },
    ],
    totalRecipients: 180,
    attachments: [],
    comments: [
      { id: "cm4", author: "Karan Malhotra", role: "student", content: "Is there a prerequisite for this workshop?", date: "2026-02-03", replies: [
        { id: "cm4r1", author: "Dr. L. Prasad", role: "admin", content: "Basic knowledge of Python programming is required.", date: "2026-02-04", replies: [] },
      ]},
    ],
    versions: [{ version: 1, date: "2026-02-03", changes: "Initial publication" }],
    isArchived: false,
    hasDigitalSignature: false,
  },
  {
    id: "c5",
    title: "Campus Placement Drive – Infosys",
    content: "Infosys will be conducting an on-campus placement drive on February 25, 2026. Eligible branches: CSE, IT, ECE. Minimum CGPA: 7.0.\n\n**Package:** ₹3.6 LPA – ₹8 LPA\n\n**Selection Process:**\n1. Online Test\n2. Technical Interview\n3. HR Interview\n\nRegister on the placement portal by February 20.",
    priority: "urgent",
    department: "CSE",
    targetYear: "4th",
    author: "Prof. S. Iyer, Placement Officer",
    publishedDate: "2026-02-10",
    isRead: false,
    readBy: [],
    totalRecipients: 320,
    attachments: [{ name: "Infosys_JD.pdf", type: "pdf", size: "890 KB" }],
    comments: [],
    versions: [{ version: 1, date: "2026-02-10", changes: "Initial publication" }],
    isArchived: false,
    hasDigitalSignature: true,
  },
  {
    id: "c6",
    title: "Library Timing Change – Extended Hours",
    content: "The central library will remain open until 10 PM from February 15 onwards to accommodate students preparing for exams. Weekend hours: 8 AM – 8 PM.",
    priority: "informational",
    department: "All",
    targetYear: "All",
    author: "Mrs. P. Dasgupta, Chief Librarian",
    publishedDate: "2026-02-09",
    isRead: true,
    readBy: [
      { name: "Rahul Kumar", timestamp: "2026-02-09 12:00" },
      { name: "Priya Singh", timestamp: "2026-02-09 12:30" },
      { name: "Amit Verma", timestamp: "2026-02-09 13:00" },
      { name: "Neha Saxena", timestamp: "2026-02-09 14:15" },
    ],
    totalRecipients: 2400,
    attachments: [],
    comments: [],
    versions: [{ version: 1, date: "2026-02-09", changes: "Initial publication" }],
    isArchived: false,
    hasDigitalSignature: false,
  },
  {
    id: "c7",
    title: "Anti-Ragging Committee – Awareness Session",
    content: "An anti-ragging awareness session will be held on February 18 at the main auditorium. Attendance is mandatory for all first-year students. Senior students serving as mentors are also requested to attend.",
    priority: "action-required",
    department: "All",
    targetYear: "1st",
    author: "Dr. M. Krishnan, Dean of Students",
    publishedDate: "2026-02-07",
    isRead: false,
    readBy: [{ name: "Ravi Shankar", timestamp: "2026-02-07 16:00" }],
    totalRecipients: 800,
    attachments: [{ name: "AntiRagging_Policy.pdf", type: "pdf", size: "1.2 MB" }],
    comments: [],
    versions: [{ version: 1, date: "2026-02-07", changes: "Initial publication" }],
    isArchived: false,
    hasDigitalSignature: true,
  },
  {
    id: "c8",
    title: "ECE Department – Lab Equipment Maintenance",
    content: "The Digital Signal Processing and Communication labs will be closed for maintenance from Feb 20-22. Students are advised to complete their lab work before the maintenance window.",
    priority: "informational",
    department: "ECE",
    targetYear: "All",
    author: "Prof. V. Rao, HOD ECE",
    publishedDate: "2026-02-06",
    isRead: true,
    readBy: [{ name: "Siddharth Menon", timestamp: "2026-02-06 10:00" }],
    totalRecipients: 450,
    attachments: [],
    comments: [],
    versions: [{ version: 1, date: "2026-02-06", changes: "Initial publication" }],
    isArchived: false,
    hasDigitalSignature: false,
  },
  {
    id: "c9",
    title: "Sports Day 2026 – Registration Open",
    content: "Annual Sports Day will be held on March 15, 2026. Events include athletics, basketball, cricket, football, badminton, and chess. Register with your department sports coordinator by March 5.",
    priority: "informational",
    department: "All",
    targetYear: "All",
    author: "Mr. D. Singh, Sports Director",
    publishedDate: "2026-02-04",
    isRead: true,
    readBy: [
      { name: "Arjun Kapoor", timestamp: "2026-02-04 09:00" },
      { name: "Meera Das", timestamp: "2026-02-04 11:00" },
    ],
    totalRecipients: 2400,
    attachments: [{ name: "Sports_Events_List.pdf", type: "pdf", size: "450 KB" }],
    comments: [
      { id: "cm9", author: "Arjun Kapoor", role: "student", content: "Can we register for multiple events?", date: "2026-02-04", replies: [
        { id: "cm9r1", author: "Mr. D. Singh", role: "admin", content: "Yes, up to 3 events per student.", date: "2026-02-04", replies: [] },
      ]},
    ],
    versions: [{ version: 1, date: "2026-02-04", changes: "Initial publication" }],
    template: "Event Notice",
    isArchived: false,
    hasDigitalSignature: false,
  },
  {
    id: "c10",
    title: "MECH Department – Industrial Visit to Tata Motors",
    content: "An industrial visit to the Tata Motors plant in Pune is scheduled for March 10-12. Interested 3rd and 4th year Mechanical Engineering students should register at the department office by February 25.\n\nEstimated cost: ₹3,500 per student (including transport and accommodation).",
    priority: "action-required",
    department: "MECH",
    targetYear: "3rd",
    author: "Prof. R. Deshmukh, HOD MECH",
    publishedDate: "2026-02-06",
    isRead: false,
    readBy: [],
    totalRecipients: 120,
    attachments: [{ name: "IV_Itinerary.pdf", type: "pdf", size: "780 KB" }],
    comments: [],
    versions: [{ version: 1, date: "2026-02-06", changes: "Initial publication" }],
    isArchived: false,
    hasDigitalSignature: false,
  },
  {
    id: "c11",
    title: "MBA Internship Submission Deadline",
    content: "All MBA 2nd year students must submit their summer internship reports by February 28, 2026. Reports should be submitted in both hard copy and soft copy (PDF) to the department office.\n\nLate submissions will attract a penalty of 10% grade deduction per day.",
    priority: "urgent",
    department: "MBA",
    targetYear: "2nd",
    author: "Dr. N. Agarwal, HOD MBA",
    publishedDate: "2026-02-09",
    isRead: false,
    readBy: [{ name: "Pooja Sharma", timestamp: "2026-02-09 15:00" }],
    totalRecipients: 90,
    attachments: [{ name: "Report_Format_Guidelines.pdf", type: "pdf", size: "560 KB" }],
    comments: [],
    versions: [{ version: 1, date: "2026-02-09", changes: "Initial publication" }],
    isArchived: false,
    hasDigitalSignature: true,
  },
  {
    id: "c12",
    title: "Guest Lecture – Blockchain Technology",
    content: "A guest lecture on 'Blockchain Technology and its Applications' by Mr. Varun Sinha, CTO of ChainTech Solutions, will be held on February 22 at 2 PM in Seminar Hall 1.\n\nOpen to all CSE and IT students.",
    priority: "informational",
    department: "CSE",
    targetYear: "All",
    author: "Dr. L. Prasad, HOD CSE",
    publishedDate: "2026-02-08",
    isRead: true,
    readBy: [
      { name: "Rohit Bansal", timestamp: "2026-02-08 10:00" },
      { name: "Ananya Gupta", timestamp: "2026-02-08 11:30" },
    ],
    totalRecipients: 500,
    attachments: [],
    comments: [],
    versions: [{ version: 1, date: "2026-02-08", changes: "Initial publication" }],
    isArchived: false,
    hasDigitalSignature: false,
  },
  {
    id: "c13",
    title: "Hostel Maintenance – Water Supply Disruption",
    content: "Due to plumbing maintenance, water supply to Boys Hostel Block A and B will be disrupted on February 16 from 8 AM to 4 PM. Students are advised to store water in advance.",
    priority: "urgent",
    department: "All",
    targetYear: "All",
    author: "Mr. G. Patil, Chief Warden",
    publishedDate: "2026-02-11",
    isRead: false,
    readBy: [],
    totalRecipients: 600,
    attachments: [],
    comments: [
      { id: "cm13", author: "Vishal Tiwari", role: "student", content: "Will the gym and mess also be affected?", date: "2026-02-11", replies: [] },
    ],
    versions: [{ version: 1, date: "2026-02-11", changes: "Initial publication" }],
    isArchived: false,
    hasDigitalSignature: false,
  },
  {
    id: "c14",
    title: "CIVIL Department – Site Visit to Metro Construction",
    content: "Civil Engineering students of 3rd year are invited for a site visit to the upcoming Metro Rail construction site on February 24. Transport will be provided. Report to the department by 8 AM.",
    priority: "informational",
    department: "CIVIL",
    targetYear: "3rd",
    author: "Prof. H. Jain, HOD CIVIL",
    publishedDate: "2026-02-07",
    isRead: true,
    readBy: [{ name: "Aditya Kulkarni", timestamp: "2026-02-07 09:30" }],
    totalRecipients: 100,
    attachments: [],
    comments: [],
    versions: [{ version: 1, date: "2026-02-07", changes: "Initial publication" }],
    isArchived: false,
    hasDigitalSignature: false,
  },
  {
    id: "c15",
    title: "EEE Department – Mini Project Presentations",
    content: "Mini project presentations for EEE 3rd year students will be conducted from March 1-5. Students must submit their project reports by February 25. Evaluation will be done by an external panel.",
    priority: "action-required",
    department: "EEE",
    targetYear: "3rd",
    author: "Dr. T. Rajan, HOD EEE",
    publishedDate: "2026-02-05",
    isRead: false,
    readBy: [],
    totalRecipients: 150,
    attachments: [{ name: "Project_Evaluation_Rubric.pdf", type: "pdf", size: "320 KB" }],
    comments: [],
    versions: [{ version: 1, date: "2026-02-05", changes: "Initial publication" }],
    isArchived: false,
    hasDigitalSignature: true,
  },
  {
    id: "c16",
    title: "Blood Donation Camp – NSS",
    content: "The NSS unit is organizing a blood donation camp on February 20 at the college ground from 9 AM to 3 PM. All eligible students and staff are encouraged to participate. Refreshments will be provided.",
    priority: "informational",
    department: "All",
    targetYear: "All",
    author: "Dr. S. Mukherjee, NSS Coordinator",
    publishedDate: "2026-02-04",
    isRead: true,
    readBy: [
      { name: "Kavya Reddy", timestamp: "2026-02-04 14:00" },
      { name: "Nikhil Sharma", timestamp: "2026-02-04 15:30" },
    ],
    totalRecipients: 2400,
    attachments: [{ name: "Blood_Camp_Poster.jpg", type: "image", size: "2.1 MB" }],
    comments: [],
    versions: [{ version: 1, date: "2026-02-04", changes: "Initial publication" }],
    template: "Event Notice",
    isArchived: false,
    hasDigitalSignature: false,
  },
  {
    id: "c17",
    title: "IT Department – Cloud Computing Certification",
    content: "AWS Cloud Computing certification training will be offered to IT department students starting March 1. The program is 6 weeks long with weekend classes. Fee: ₹5,000 (subsidized). Register at the IT department office.",
    priority: "informational",
    department: "IT",
    targetYear: "3rd",
    author: "Prof. J. Mishra, HOD IT",
    publishedDate: "2026-02-03",
    isRead: false,
    readBy: [{ name: "Tanvi Joshi", timestamp: "2026-02-03 16:00" }],
    totalRecipients: 200,
    attachments: [{ name: "AWS_Training_Details.pdf", type: "pdf", size: "1.5 MB" }],
    comments: [],
    versions: [{ version: 1, date: "2026-02-03", changes: "Initial publication" }],
    isArchived: false,
    hasDigitalSignature: false,
  },
  {
    id: "c18",
    title: "College Annual Day Celebration",
    content: "The Annual Day celebration will be held on March 25, 2026. Cultural performances, award ceremony, and alumni meet are planned. All students must confirm their attendance through their class representatives by March 15.",
    priority: "informational",
    department: "All",
    targetYear: "All",
    author: "Dr. V. Pillai, Principal",
    publishedDate: "2026-01-28",
    isRead: true,
    readBy: [
      { name: "Rahul Kumar", timestamp: "2026-01-28 10:00" },
      { name: "Priya Singh", timestamp: "2026-01-28 11:00" },
      { name: "Amit Verma", timestamp: "2026-01-29 09:00" },
    ],
    totalRecipients: 2400,
    attachments: [],
    comments: [],
    versions: [{ version: 1, date: "2026-01-28", changes: "Initial publication" }],
    template: "Event Notice",
    isArchived: true,
    hasDigitalSignature: true,
  },
  {
    id: "c19",
    title: "Scholarship Applications – Merit-Based",
    content: "Applications are invited for merit-based scholarships for the academic year 2026-27. Students with CGPA 8.5 and above are eligible. Submit applications with marksheets to the scholarship cell by March 10.\n\nScholarship covers 50% of tuition fees.",
    priority: "action-required",
    department: "All",
    targetYear: "All",
    author: "Dr. A. Chopra, Scholarship Committee Chair",
    publishedDate: "2026-02-10",
    isRead: false,
    readBy: [],
    totalRecipients: 2400,
    attachments: [{ name: "Scholarship_Application_Form.pdf", type: "pdf", size: "420 KB" }],
    comments: [
      { id: "cm19", author: "Neha Saxena", role: "student", content: "Is SGPA considered or only CGPA?", date: "2026-02-10", replies: [
        { id: "cm19r1", author: "Dr. A. Chopra", role: "admin", content: "Only CGPA is considered for eligibility.", date: "2026-02-10", replies: [] },
      ]},
    ],
    versions: [{ version: 1, date: "2026-02-10", changes: "Initial publication" }],
    isArchived: false,
    hasDigitalSignature: true,
  },
  {
    id: "c20",
    title: "Coding Club – Weekly Contest #15",
    content: "This week's coding contest will be held on Saturday, February 14 at 4 PM on Codeforces. All CSE and IT students are welcome. Top 3 performers will receive certificates.\n\nJoin the WhatsApp group for the contest link.",
    priority: "informational",
    department: "CSE",
    targetYear: "All",
    author: "Arjun Kapoor, Coding Club President",
    publishedDate: "2026-02-11",
    isRead: true,
    readBy: [{ name: "Karan Malhotra", timestamp: "2026-02-11 08:00" }],
    totalRecipients: 300,
    attachments: [],
    comments: [],
    versions: [{ version: 1, date: "2026-02-11", changes: "Initial publication" }],
    isArchived: false,
    hasDigitalSignature: false,
  },
  {
    id: "c21",
    title: "Campus WiFi Upgrade – Downtime Notice",
    content: "The campus WiFi infrastructure will undergo an upgrade on February 17 from 11 PM to 6 AM. Internet connectivity may be intermittent during this period. We apologize for the inconvenience.",
    priority: "urgent",
    department: "All",
    targetYear: "All",
    author: "Mr. B. Kumar, IT Infrastructure Head",
    publishedDate: "2026-02-11",
    isRead: false,
    readBy: [],
    totalRecipients: 2400,
    attachments: [],
    comments: [],
    versions: [{ version: 1, date: "2026-02-11", changes: "Initial publication" }],
    isArchived: false,
    hasDigitalSignature: false,
  },
  {
    id: "c22",
    title: "Previous Year Question Papers Available",
    content: "Previous year question papers for all departments (2020-2025) are now available on the library portal. Students can download them for exam preparation.",
    priority: "informational",
    department: "All",
    targetYear: "All",
    author: "Mrs. P. Dasgupta, Chief Librarian",
    publishedDate: "2026-01-20",
    isRead: true,
    readBy: [
      { name: "Multiple students", timestamp: "2026-01-20" },
    ],
    totalRecipients: 2400,
    attachments: [],
    comments: [],
    versions: [{ version: 1, date: "2026-01-20", changes: "Initial publication" }],
    isArchived: true,
    hasDigitalSignature: false,
  },
];

export const notifications: Notification[] = [
  { id: "n1", title: "New Urgent Circular", message: "End Semester Examination Schedule has been published", type: "in-app", isRead: false, date: "2026-02-11 09:00", circularId: "c1" },
  { id: "n2", title: "Placement Drive", message: "Infosys campus placement drive on Feb 25", type: "push", isRead: false, date: "2026-02-10 14:00", circularId: "c5" },
  { id: "n3", title: "Fee Deadline Reminder", message: "Fee payment deadline extended to Feb 28", type: "email", isRead: false, date: "2026-02-08 10:00", circularId: "c3" },
  { id: "n4", title: "WiFi Downtime", message: "Campus WiFi upgrade scheduled for Feb 17", type: "sms", isRead: true, date: "2026-02-11 08:30", circularId: "c21" },
  { id: "n5", title: "Scholarship Applications Open", message: "Apply for merit-based scholarships by March 10", type: "in-app", isRead: false, date: "2026-02-10 11:00", circularId: "c19" },
  { id: "n6", title: "Workshop Reminder", message: "ML Workshop registration closing soon", type: "push", isRead: true, date: "2026-02-03 09:00", circularId: "c4" },
  { id: "n7", title: "Sports Day", message: "Annual Sports Day registration is open", type: "in-app", isRead: true, date: "2026-02-04 10:00", circularId: "c9" },
  { id: "n8", title: "Hostel Notice", message: "Water supply disruption on Feb 16", type: "sms", isRead: false, date: "2026-02-11 07:00", circularId: "c13" },
];

export const analyticsData: AnalyticsData[] = [
  { department: "CSE", reach: 92, readRate: 87, avgTimeToRead: 2.3 },
  { department: "ECE", reach: 85, readRate: 78, avgTimeToRead: 3.1 },
  { department: "MECH", reach: 78, readRate: 71, avgTimeToRead: 4.2 },
  { department: "MBA", reach: 88, readRate: 82, avgTimeToRead: 2.8 },
  { department: "CIVIL", reach: 80, readRate: 74, avgTimeToRead: 3.5 },
  { department: "EEE", reach: 83, readRate: 76, avgTimeToRead: 3.0 },
  { department: "IT", reach: 90, readRate: 85, avgTimeToRead: 2.5 },
];

export const departments: Department[] = ["All", "CSE", "ECE", "MECH", "MBA", "CIVIL", "EEE", "IT"];
export const years: Year[] = ["All", "1st", "2nd", "3rd", "4th"];
export const priorities: Priority[] = ["urgent", "informational", "action-required"];
