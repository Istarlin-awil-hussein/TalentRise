import {
  DEMO_USERS,
  INITIAL_ACTIVITY,
  INITIAL_JOBS,
  INITIAL_MENTORS,
  INITIAL_NETWORKING_POSTS,
  INITIAL_RESOURCES,
} from '../data/seedData';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import {
  ApplicationStatus,
  JobApplication,
  JobOpportunity,
  MentorProfile,
  MentorshipRequest,
  NetworkingPost,
  PlatformActivityItem,
  RegisterPayload,
  ResourceArticle,
  SavedJob,
  SkillItem,
  UserProfile,
  UserRole,
} from '../types';

const STORAGE_KEYS = {
  USERS: 'tb_demo_users_v1',
  CURRENT_USER_ID: 'tb_demo_current_user_id_v1',
  JOBS: 'tb_demo_jobs_v1',
  APPLICATIONS: 'tb_demo_applications_v1',
  SAVED_JOBS: 'tb_demo_saved_jobs_v1',
  MENTORS: 'tb_demo_mentors_v1',
  MENTORSHIP_REQUESTS: 'tb_demo_mentorship_requests_v1',
  RESOURCES: 'tb_demo_resources_v1',
  POSTS: 'tb_demo_networking_posts_v1',
  ACTIVITY: 'tb_demo_activity_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      window.localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors in restricted environments
  }
}

function createId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

const INITIAL_APPLICATIONS: JobApplication[] = [
  {
    id: 'app-demo-1',
    jobId: 'job-1',
    userId: 'demo-seeker-1',
    applicantName: 'Layla Al-Mansoor',
    status: 'Shortlisted',
    coverNote:
      'Five years building accessible TypeScript and React interfaces for logistics platforms, eager to contribute to civic portals.',
    matchPercentage: 84,
    submittedAt: '2026-11-21T10:00:00.000Z',
  },
];

const INITIAL_SAVED_JOBS: SavedJob[] = [
  {
    id: 'saved-demo-1',
    jobId: 'job-12',
    userId: 'demo-seeker-1',
    savedAt: '2026-11-22T08:30:00.000Z',
  },
];

const INITIAL_MENTORSHIP_REQUESTS: MentorshipRequest[] = [
  {
    id: 'mreq-demo-1',
    mentorId: 'mentor-2',
    mentorName: 'Markus Weber',
    userId: 'demo-seeker-1',
    requesterName: 'Layla Al-Mansoor',
    topic: 'German Tech Hiring & Portfolio Review',
    message:
      'Would appreciate 20 minutes of feedback on presenting my React/TypeScript case studies and Anabin equivalency summary.',
    status: 'Scheduled',
    createdAt: '2026-11-24T10:15:00.000Z',
  },
];

export const dataService = {
  isSupabaseMode(): boolean {
    return isSupabaseConfigured && supabase !== null;
  },

  async initializeSession(): Promise<UserProfile | null> {
    if (this.isSupabaseMode() && supabase) {
      const { data: sessionData } = await supabase.auth.getSession();
      const authUser = sessionData.session?.user;
      if (!authUser) return null;
      return await this.fetchSupabaseProfile(authUser.id, authUser.email || '');
    }

    const users = readStorage<UserProfile[]>(STORAGE_KEYS.USERS, DEMO_USERS);
    const currentId = window.localStorage.getItem(STORAGE_KEYS.CURRENT_USER_ID);
    if (!currentId) return null;
    return users.find((u) => u.id === currentId) || null;
  },

  async fetchSupabaseProfile(userId: string, email: string): Promise<UserProfile | null> {
    if (!supabase) return null;
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (!profile) return null;

    const [{ data: skills }, { data: education }, { data: experience }] = await Promise.all([
      supabase.from('skills').select('*').eq('user_id', userId),
      supabase.from('education').select('*').eq('user_id', userId),
      supabase.from('experience').select('*').eq('user_id', userId),
    ]);

    return {
      id: profile.id,
      fullName: profile.full_name || 'TalentBridge User',
      email: profile.email || email,
      role: (profile.role as UserRole) || 'job_seeker',
      country: profile.country || '',
      professionalField: profile.professional_field || '',
      educationLevel: profile.education_level || '',
      yearsExperience: profile.years_experience || 0,
      headline: profile.headline || '',
      bio: profile.bio || '',
      skills: (skills || []).map((s) => ({
        id: s.id,
        name: s.name,
        category: s.category,
        proficiency: s.proficiency,
      })),
      education: (education || []).map((e) => ({
        id: e.id,
        degree: e.degree,
        institution: e.institution,
        country: e.country,
        fieldOfStudy: e.field_of_study,
        graduationYear: e.graduation_year,
        credentialType: e.credential_type,
        requiresRecognition: e.requires_recognition,
        recognitionStatus: e.recognition_status === 'completed' ? 'Completed' : e.recognition_status === 'in_progress' ? 'In progress' : 'Not started',
        verificationSource: 'Self-declared',
        notes: e.notes,
      })),
      experience: (experience || []).map((ex) => ({
        id: ex.id,
        title: ex.title,
        organization: ex.organization,
        country: ex.country,
        startDate: ex.start_date,
        endDate: ex.end_date,
        description: ex.description,
      })),
      portfolioLinks: Array.isArray(profile.portfolio_links) ? profile.portfolio_links : [],
      credentialChecklist: profile.credential_checklist || {},
      readinessChecklist: profile.readiness_checklist || {},
      preferredReadinessCountry: profile.country || 'Germany',
      createdAt: profile.created_at,
    };
  },

  async login(email: string, password: string): Promise<{ user: UserProfile | null; error?: string }> {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) {
      return { user: null, error: 'Email and password are required.' };
    }

    if (this.isSupabaseMode() && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      });
      if (error || !data.user) {
        return { user: null, error: error?.message || 'Unable to sign in with Supabase.' };
      }
      const profile = await this.fetchSupabaseProfile(data.user.id, data.user.email || cleanEmail);
      return { user: profile };
    }

    // Demo Mode: localStorage demonstration lookup (no server-side security claimed)
    const users = readStorage<UserProfile[]>(STORAGE_KEYS.USERS, DEMO_USERS);
    const matched = users.find((u) => u.email.toLowerCase() === cleanEmail);
    if (!matched) {
      return {
        user: null,
        error:
          'No local demo account found for that email. Try registering a new demo account or selecting one of the quick demo profiles below.',
      };
    }

    window.localStorage.setItem(STORAGE_KEYS.CURRENT_USER_ID, matched.id);
    return { user: matched };
  },

  async loginAsDemoAccount(userId: string): Promise<UserProfile | null> {
    if (this.isSupabaseMode()) return null;
    const users = readStorage<UserProfile[]>(STORAGE_KEYS.USERS, DEMO_USERS);
    const found = users.find((u) => u.id === userId) || null;
    if (found) {
      window.localStorage.setItem(STORAGE_KEYS.CURRENT_USER_ID, found.id);
    }
    return found;
  },

  async register(payload: RegisterPayload): Promise<{ user: UserProfile | null; error?: string }> {
    const cleanEmail = payload.email.trim().toLowerCase();
    const parsedSkills: SkillItem[] = payload.skillsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 20)
      .map((name, idx) => ({
        id: createId(`sk-${idx}`),
        name,
        category: 'technical',
        proficiency: 'Intermediate',
      }));

    if (this.isSupabaseMode() && supabase) {
      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password: payload.password,
      });
      if (error || !data.user) {
        return { user: null, error: error?.message || 'Unable to create Supabase account.' };
      }

      const { error: profileError } = await supabase.from('profiles').insert({
        id: data.user.id,
        email: cleanEmail,
        full_name: payload.fullName.trim(),
        role: payload.role,
        country: payload.country,
        professional_field: payload.professionalField,
        education_level: payload.educationLevel,
        years_experience: payload.yearsExperience,
        headline: `${payload.professionalField} Professional · ${payload.country}`,
      });

      if (profileError) {
        return { user: null, error: profileError.message };
      }

      if (parsedSkills.length > 0) {
        await supabase.from('skills').insert(
          parsedSkills.map((sk) => ({
            user_id: data.user!.id,
            name: sk.name,
            category: sk.category,
            proficiency: sk.proficiency,
          }))
        );
      }

      const profile = await this.fetchSupabaseProfile(data.user.id, cleanEmail);
      return { user: profile };
    }

    const users = readStorage<UserProfile[]>(STORAGE_KEYS.USERS, DEMO_USERS);
    if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      return { user: null, error: 'An account with this email already exists in local demo storage.' };
    }

    const newUser: UserProfile = {
      id: createId('demo-user'),
      fullName: payload.fullName.trim(),
      email: cleanEmail,
      role: payload.role,
      country: payload.country,
      professionalField: payload.professionalField,
      educationLevel: payload.educationLevel,
      yearsExperience: payload.yearsExperience,
      headline: `${payload.professionalField} · ${payload.country}`,
      bio: `${payload.yearsExperience} years of experience in ${payload.professionalField}. Joined TalentBridge to explore opportunities and recognition pathways.`,
      skills: parsedSkills,
      education: [
        {
          id: createId('edu'),
          degree: payload.educationLevel,
          institution: 'Self-declared academic background',
          country: payload.country,
          fieldOfStudy: payload.professionalField,
          graduationYear: '',
          credentialType: 'degree',
          requiresRecognition: false,
          recognitionStatus: 'Not started',
          verificationSource: 'Self-declared',
          notes: 'Update with your institution and coursework details in Skills & Credentials.',
        },
      ],
      experience: [],
      portfolioLinks: [],
      credentialChecklist: {},
      readinessChecklist: {},
      preferredReadinessCountry: payload.country || 'Germany',
      createdAt: new Date().toISOString(),
    };

    const nextUsers = [newUser, ...users];
    writeStorage(STORAGE_KEYS.USERS, nextUsers);
    window.localStorage.setItem(STORAGE_KEYS.CURRENT_USER_ID, newUser.id);
    this.logActivity(`Registered new ${payload.role.replace('_', ' ')} profile`, newUser.fullName, 'Registration');
    return { user: newUser };
  },

  async logout(): Promise<void> {
    if (this.isSupabaseMode() && supabase) {
      await supabase.auth.signOut();
      return;
    }
    window.localStorage.removeItem(STORAGE_KEYS.CURRENT_USER_ID);
  },

  async updateProfile(updated: UserProfile): Promise<UserProfile> {
    if (this.isSupabaseMode() && supabase) {
      await supabase
        .from('profiles')
        .update({
          full_name: updated.fullName,
          country: updated.country,
          professional_field: updated.professionalField,
          education_level: updated.educationLevel,
          years_experience: updated.yearsExperience,
          headline: updated.headline,
          bio: updated.bio,
          portfolio_links: updated.portfolioLinks,
          credential_checklist: updated.credentialChecklist,
          readiness_checklist: updated.readinessChecklist,
          updated_at: new Date().toISOString(),
        })
        .eq('id', updated.id);
      return updated;
    }

    const users = readStorage<UserProfile[]>(STORAGE_KEYS.USERS, DEMO_USERS);
    const nextUsers = users.map((u) => (u.id === updated.id ? updated : u));
    writeStorage(STORAGE_KEYS.USERS, nextUsers);
    return updated;
  },

  async listUsers(): Promise<UserProfile[]> {
    if (this.isSupabaseMode() && supabase) {
      const { data } = await supabase.from('profiles').select('*').order('created_at', { ascending: false });
      return (data || []).map((p) => ({
        id: p.id,
        fullName: p.full_name,
        email: p.email,
        role: p.role,
        country: p.country,
        professionalField: p.professional_field,
        educationLevel: p.education_level,
        yearsExperience: p.years_experience,
        headline: p.headline,
        bio: p.bio,
        skills: [],
        education: [],
        experience: [],
        portfolioLinks: [],
        credentialChecklist: {},
        readinessChecklist: {},
        preferredReadinessCountry: p.country,
        createdAt: p.created_at,
      }));
    }
    return readStorage<UserProfile[]>(STORAGE_KEYS.USERS, DEMO_USERS);
  },

  async listJobs(): Promise<JobOpportunity[]> {
    if (this.isSupabaseMode() && supabase) {
      const { data } = await supabase.from('jobs').select('*').order('created_at', { ascending: false });
      if (data && data.length > 0) {
        return data.map((j) => ({
          id: j.id,
          title: j.title,
          organization: j.organization,
          country: j.country,
          location: j.location,
          workMode: j.work_mode,
          jobType: j.job_type,
          field: j.field,
          experienceLevel: j.experience_level,
          requiredSkills: j.required_skills || [],
          description: j.description,
          deadline: j.deadline,
          isDemoListing: j.is_demo_listing,
          createdBy: j.created_by,
          createdAt: j.created_at,
        }));
      }
    }
    return readStorage<JobOpportunity[]>(STORAGE_KEYS.JOBS, INITIAL_JOBS);
  },

  async saveJobListing(job: Omit<JobOpportunity, 'id' | 'createdAt'> & { id?: string }): Promise<JobOpportunity[]> {
    const existing = await this.listJobs();
    if (job.id) {
      const updatedList = existing.map((j) => (j.id === job.id ? { ...j, ...job } : j));
      writeStorage(STORAGE_KEYS.JOBS, updatedList);
      return updatedList;
    }
    const created: JobOpportunity = {
      ...job,
      id: createId('job'),
      createdAt: new Date().toISOString(),
    };
    const next = [created, ...existing];
    writeStorage(STORAGE_KEYS.JOBS, next);
    this.logActivity(`Published listing: ${created.title}`, created.organization, 'Listing');
    return next;
  },

  async deleteJobListing(jobId: string): Promise<JobOpportunity[]> {
    const existing = await this.listJobs();
    const next = existing.filter((j) => j.id !== jobId);
    writeStorage(STORAGE_KEYS.JOBS, next);
    return next;
  },

  async listApplications(): Promise<JobApplication[]> {
    return readStorage<JobApplication[]>(STORAGE_KEYS.APPLICATIONS, INITIAL_APPLICATIONS);
  },

  async submitApplication(app: Omit<JobApplication, 'id' | 'submittedAt' | 'status'>): Promise<JobApplication[]> {
    const existing = await this.listApplications();
    if (existing.some((a) => a.jobId === app.jobId && a.userId === app.userId)) {
      return existing;
    }
    const created: JobApplication = {
      ...app,
      id: createId('app'),
      status: 'Submitted',
      submittedAt: new Date().toISOString(),
    };
    const next = [created, ...existing];
    writeStorage(STORAGE_KEYS.APPLICATIONS, next);
    this.logActivity(`Submitted application for job ${app.jobId}`, app.applicantName, 'Application');
    return next;
  },

  async updateApplicationStatus(appId: string, status: ApplicationStatus): Promise<JobApplication[]> {
    const existing = await this.listApplications();
    const next = existing.map((a) => (a.id === appId ? { ...a, status } : a));
    writeStorage(STORAGE_KEYS.APPLICATIONS, next);
    return next;
  },

  async listSavedJobs(): Promise<SavedJob[]> {
    return readStorage<SavedJob[]>(STORAGE_KEYS.SAVED_JOBS, INITIAL_SAVED_JOBS);
  },

  async toggleSavedJob(jobId: string, userId: string): Promise<SavedJob[]> {
    const existing = await this.listSavedJobs();
    const exists = existing.some((s) => s.jobId === jobId && s.userId === userId);
    const next = exists
      ? existing.filter((s) => !(s.jobId === jobId && s.userId === userId))
      : [{ id: createId('saved'), jobId, userId, savedAt: new Date().toISOString() }, ...existing];
    writeStorage(STORAGE_KEYS.SAVED_JOBS, next);
    return next;
  },

  async listMentors(): Promise<MentorProfile[]> {
    return readStorage<MentorProfile[]>(STORAGE_KEYS.MENTORS, INITIAL_MENTORS);
  },

  async listMentorshipRequests(): Promise<MentorshipRequest[]> {
    return readStorage<MentorshipRequest[]>(
      STORAGE_KEYS.MENTORSHIP_REQUESTS,
      INITIAL_MENTORSHIP_REQUESTS
    );
  },

  async createMentorshipRequest(
    req: Omit<MentorshipRequest, 'id' | 'status' | 'createdAt'>
  ): Promise<MentorshipRequest[]> {
    const existing = await this.listMentorshipRequests();
    const created: MentorshipRequest = {
      ...req,
      id: createId('mreq'),
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };
    const next = [created, ...existing];
    writeStorage(STORAGE_KEYS.MENTORSHIP_REQUESTS, next);
    this.logActivity(`Requested mentorship with ${req.mentorName}`, req.requesterName, 'Mentorship');
    return next;
  },

  async updateMentorshipStatus(
    requestId: string,
    status: MentorshipRequest['status']
  ): Promise<MentorshipRequest[]> {
    const existing = await this.listMentorshipRequests();
    const next = existing.map((r) => (r.id === requestId ? { ...r, status } : r));
    writeStorage(STORAGE_KEYS.MENTORSHIP_REQUESTS, next);
    return next;
  },

  async listResources(): Promise<ResourceArticle[]> {
    return readStorage<ResourceArticle[]>(STORAGE_KEYS.RESOURCES, INITIAL_RESOURCES);
  },

  async saveResource(
    article: Omit<ResourceArticle, 'id'> & { id?: string }
  ): Promise<ResourceArticle[]> {
    const existing = await this.listResources();
    if (article.id) {
      const next = existing.map((r) => (r.id === article.id ? { ...r, ...article } : r));
      writeStorage(STORAGE_KEYS.RESOURCES, next);
      return next;
    }
    const created: ResourceArticle = { ...article, id: createId('res') };
    const next = [created, ...existing];
    writeStorage(STORAGE_KEYS.RESOURCES, next);
    this.logActivity(`Added resource: ${created.title}`, 'Administrator', 'Resource');
    return next;
  },

  async deleteResource(resourceId: string): Promise<ResourceArticle[]> {
    const existing = await this.listResources();
    const next = existing.filter((r) => r.id !== resourceId);
    writeStorage(STORAGE_KEYS.RESOURCES, next);
    return next;
  },

  async listNetworkingPosts(): Promise<NetworkingPost[]> {
    return readStorage<NetworkingPost[]>(STORAGE_KEYS.POSTS, INITIAL_NETWORKING_POSTS);
  },

  async addNetworkingPost(
    post: Omit<NetworkingPost, 'id' | 'repliesCount' | 'createdAt'>
  ): Promise<NetworkingPost[]> {
    const existing = await this.listNetworkingPosts();
    const created: NetworkingPost = {
      ...post,
      id: createId('post'),
      repliesCount: 0,
      createdAt: new Date().toISOString(),
    };
    const next = [created, ...existing];
    writeStorage(STORAGE_KEYS.POSTS, next);
    return next;
  },

  listActivity(): PlatformActivityItem[] {
    return readStorage<PlatformActivityItem[]>(STORAGE_KEYS.ACTIVITY, INITIAL_ACTIVITY);
  },

  logActivity(
    action: string,
    actor: string,
    category: PlatformActivityItem['category']
  ): PlatformActivityItem[] {
    const existing = this.listActivity();
    const next: PlatformActivityItem[] = [
      {
        id: createId('act'),
        action,
        actor,
        category,
        timestamp: new Date().toISOString(),
      },
      ...existing,
    ].slice(0, 40);
    writeStorage(STORAGE_KEYS.ACTIVITY, next);
    return next;
  },
};
