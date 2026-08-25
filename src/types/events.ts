export type EventCategory =
  | 'technical'
  | 'cultural'
  | 'sports'
  | 'clubs'
  | 'workshops'
  | 'competitions'
  | 'entrepreneurship';

export type EventType =
  | 'hackathon'
  | 'coding'
  | 'ai_prompt'
  | 'cybersecurity'
  | 'tech_talk'
  | 'workshop'
  | 'exhibition'
  | 'cultural'
  | 'music'
  | 'dance'
  | 'sports'
  | 'recruitment'
  | 'entrepreneurship'
  | 'startup'
  | 'photography_design'
  | 'quiz'
  | 'gaming'
  | 'other';

export type EventStatus = 'open' | 'closing_soon' | 'happening_today' | 'closed' | 'completed';

export interface SRMEvent {
  id: string;
  title: string;
  category: EventCategory;
  type: EventType;
  date: string; // YYYY-MM-DD
  time: string; // e.g. "10:00 AM - 4:00 PM"
  venue: string;
  campus: string; // e.g. "KTR Main Campus", "Ramapuram", "Vadapalani", "AP Amaravati", "Delhi-NCR"
  organizer: string;
  description: string;
  fullDescription?: string;
  image: string;
  registrationLink?: string;
  status: EventStatus;
  eligibility: string;
  tags: string[];
  isVerified: boolean;
  registrationDeadline?: string;
  rules?: string[];
  prizes?: { rank: string; reward: string }[];
  contactEmail?: string;
  contactPhone?: string;
  isFeatured?: boolean;
  registeredCount?: number;
  maxCapacity?: number;
}

export type ClubCategory =
  | 'Technical'
  | 'Coding'
  | 'Cybersecurity'
  | 'AI/ML'
  | 'Robotics'
  | 'Cultural'
  | 'Literary'
  | 'Photography'
  | 'Entrepreneurship'
  | 'Sports'
  | 'Social';

export interface StudentClub {
  id: string;
  name: string;
  category: ClubCategory;
  shortDescription: string;
  fullDescription?: string;
  areasOfInterest: string[];
  upcomingActivity: string;
  bannerImage: string;
  logo: string;
  memberCount?: number;
  meetingVenue?: string;
  leadContact?: string;
  instagramHandle?: string;
  isVerified: boolean;
  tags: string[];
}

export type OpportunityCategory =
  | 'hackathons'
  | 'internships'
  | 'workshops'
  | 'competitions'
  | 'research'
  | 'projects'
  | 'ambassador'
  | 'recruitment'
  | 'startup'
  | 'certification';

export interface CampusOpportunity {
  id: string;
  title: string;
  category: OpportunityCategory;
  organization: string;
  location: string;
  type: string;
  stipend?: string;
  deadline: string;
  description: string;
  applyUrl: string;
  tags: string[];
  isVerified: boolean;
  eligibility?: string;
}

export type NewsCategory =
  | 'Campus Events'
  | 'Student Activities'
  | 'Technology'
  | 'Clubs'
  | 'Competitions'
  | 'Achievements'
  | 'Workshops'
  | 'Innovation';

export interface CampusUpdate {
  id: string;
  title: string;
  category: NewsCategory;
  date: string;
  readTime: string;
  summary: string;
  content?: string;
  author: string;
  image: string;
  isSample: boolean;
}

export interface EventRegistration {
  id: string;
  eventId: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  department?: string;
  year?: string;
  registeredAt: string;
  eventTitle: string;
  eventDate: string;
  eventVenue: string;
}
