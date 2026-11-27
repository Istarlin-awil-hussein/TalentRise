export type UserRole = 'job_seeker' | 'employer' | 'mentor' | 'admin';

export type JobCategory =
  | 'Software Development'
  | 'Information Technology'
  | 'Data Analysis'
  | 'Digital Marketing'
  | 'Finance'
  | 'Project Management'
  | 'Healthcare Administration'
  | 'Community Development'
  | 'Humanitarian Work'
  | 'Education'
  | 'Business Administration';

export type WorkMode = 'Remote' | 'Onsite' | 'Hybrid';
export type JobType = 'Full-time' | 'Part-time' | 'Contract';
export type ExperienceLevel = 'Entry' | 'Mid' | 'Senior';

export type ApplicationStatus =
  | 'Submitted'
  | 'Under review'
  | 'Shortlisted'
  | 'Interview'
  | 'Rejected'
  | 'Accepted';

export type ChecklistStatus = 'Not started' | 'In progress' | 'Completed';

export type ResourceCategory =
  | 'CV Writing'
  | 'Interview Preparation'
  | 'Digital Skills'
  | 'Communication'
  | 'Remote Work'
  | 'Financial Literacy'
  | 'Entrepreneurship'
  | 'Career Development'
  | 'Credential Recognition'
  | 'Professional Networking';

export interface SkillItem {
  id: string;
  name: string;
  category: 'technical' | 'professional' | 'language';
  proficiency: 'Foundation' | 'Intermediate' | 'Advanced' | 'Native / Fluent';
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  country: string;
  fieldOfStudy: string;
  graduationYear: string;
  credentialType: 'degree' | 'certification' | 'bridging_course';
  requiresRecognition: boolean;
  recognitionStatus: ChecklistStatus;
  verificationSource: 'Self-declared' | 'External assessment in progress' | 'External assessment recorded';
  notes: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  country: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface PortfolioLink {
  id: string;
  label: string;
  url: string;
}

export interface CredentialStepStatus {
  [stepId: string]: ChecklistStatus;
}

export interface ReadinessChecklistState {
  [itemId: string]: boolean;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  country: string;
  professionalField: string;
  educationLevel: string;
  yearsExperience: number;
  headline: string;
  bio: string;
  skills: SkillItem[];
  education: EducationItem[];
  experience: ExperienceItem[];
  portfolioLinks: PortfolioLink[];
  credentialChecklist: CredentialStepStatus;
  readinessChecklist: ReadinessChecklistState;
  preferredReadinessCountry: string;
  createdAt: string;
}

export interface JobOpportunity {
  id: string;
  title: string;
  organization: string;
  country: string;
  location: string;
  workMode: WorkMode;
  jobType: JobType;
  field: JobCategory;
  experienceLevel: ExperienceLevel;
  requiredSkills: string[];
  description: string;
  deadline: string;
  isDemoListing: boolean;
  createdBy?: string;
  createdAt: string;
}

export interface JobApplication {
  id: string;
  jobId: string;
  userId: string;
  applicantName: string;
  status: ApplicationStatus;
  coverNote: string;
  matchPercentage: number;
  submittedAt: string;
}

export interface SavedJob {
  id: string;
  jobId: string;
  userId: string;
  savedAt: string;
}

export interface MentorProfile {
  id: string;
  name: string;
  roleTitle: string;
  organization: string;
  professionalArea: string;
  yearsExperience: number;
  country: string;
  languages: string[];
  bio: string;
  skills: string[];
  availability: 'Available' | 'Limited slots' | 'Waitlist';
  isDemoMentor: boolean;
}

export interface MentorshipRequest {
  id: string;
  mentorId: string;
  mentorName: string;
  userId: string;
  requesterName: string;
  topic: string;
  message: string;
  status: 'Pending' | 'Scheduled' | 'Completed' | 'Declined';
  createdAt: string;
}

export interface NetworkingPost {
  id: string;
  authorName: string;
  authorRole: string;
  circle: string;
  title: string;
  body: string;
  repliesCount: number;
  createdAt: string;
}

export interface ResourceArticle {
  id: string;
  title: string;
  description: string;
  category: ResourceCategory;
  readingTime: string;
  content: string[];
  keyTakeaways: string[];
}

export interface PlatformActivityItem {
  id: string;
  action: string;
  actor: string;
  category: 'Registration' | 'Application' | 'Mentorship' | 'Listing' | 'Resource';
  timestamp: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  mode?: 'live' | 'demo';
}

export interface RegisterPayload {
  fullName: string;
  email: string;
  password: string;
  role: Exclude<UserRole, 'admin'>;
  country: string;
  professionalField: string;
  educationLevel: string;
  skillsText: string;
  yearsExperience: number;
}
