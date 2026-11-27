import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { dataService } from '../services/dataService';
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
  UserProfile,
} from '../types';

interface AppContextValue {
  user: UserProfile | null;
  allUsers: UserProfile[];
  isLoading: boolean;
  isSupabaseMode: boolean;
  jobs: JobOpportunity[];
  applications: JobApplication[];
  savedJobs: SavedJob[];
  mentors: MentorProfile[];
  mentorshipRequests: MentorshipRequest[];
  resources: ResourceArticle[];
  networkingPosts: NetworkingPost[];
  activityLog: PlatformActivityItem[];
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  loginDemoAccount: (userId: string) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
  updateProfile: (updated: UserProfile) => Promise<void>;
  toggleSaveJob: (jobId: string) => Promise<void>;
  submitApplication: (jobId: string, coverNote: string, matchPercentage: number) => Promise<boolean>;
  updateApplicationStatus: (appId: string, status: ApplicationStatus) => Promise<void>;
  saveJobListing: (job: Omit<JobOpportunity, 'id' | 'createdAt'> & { id?: string }) => Promise<void>;
  deleteJobListing: (jobId: string) => Promise<void>;
  requestMentorship: (mentor: MentorProfile, topic: string, message: string) => Promise<boolean>;
  updateMentorshipStatus: (requestId: string, status: MentorshipRequest['status']) => Promise<void>;
  saveResource: (article: Omit<ResourceArticle, 'id'> & { id?: string }) => Promise<void>;
  deleteResource: (resourceId: string) => Promise<void>;
  createNetworkingPost: (circle: string, title: string, body: string) => Promise<void>;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [allUsers, setAllUsers] = useState<UserProfile[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [jobs, setJobs] = useState<JobOpportunity[]>([]);
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [savedJobs, setSavedJobs] = useState<SavedJob[]>([]);
  const [mentors, setMentors] = useState<MentorProfile[]>([]);
  const [mentorshipRequests, setMentorshipRequests] = useState<MentorshipRequest[]>([]);
  const [resources, setResources] = useState<ResourceArticle[]>([]);
  const [networkingPosts, setNetworkingPosts] = useState<NetworkingPost[]>([]);
  const [activityLog, setActivityLog] = useState<PlatformActivityItem[]>([]);

  const isSupabaseMode = dataService.isSupabaseMode();

  const refreshData = useCallback(async () => {
    const [
      usersList,
      jobsList,
      appsList,
      savedList,
      mentorsList,
      mReqList,
      resourcesList,
      postsList,
    ] = await Promise.all([
      dataService.listUsers(),
      dataService.listJobs(),
      dataService.listApplications(),
      dataService.listSavedJobs(),
      dataService.listMentors(),
      dataService.listMentorshipRequests(),
      dataService.listResources(),
      dataService.listNetworkingPosts(),
    ]);

    setAllUsers(usersList);
    setJobs(jobsList);
    setApplications(appsList);
    setSavedJobs(savedList);
    setMentors(mentorsList);
    setMentorshipRequests(mReqList);
    setResources(resourcesList);
    setNetworkingPosts(postsList);
    setActivityLog(dataService.listActivity());
  }, []);

  useEffect(() => {
    let mounted = true;
    async function boot() {
      try {
        const [sessionUser] = await Promise.all([dataService.initializeSession(), refreshData()]);
        if (mounted) {
          setUser(sessionUser);
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    }
    boot();
    return () => {
      mounted = false;
    };
  }, [refreshData]);

  const login = async (email: string, password: string) => {
    const res = await dataService.login(email, password);
    if (res.user) {
      setUser(res.user);
      await refreshData();
      return { ok: true };
    }
    return { ok: false, error: res.error || 'Authentication failed.' };
  };

  const loginDemoAccount = async (userId: string) => {
    const demoUser = await dataService.loginAsDemoAccount(userId);
    if (demoUser) {
      setUser(demoUser);
      await refreshData();
    }
  };

  const register = async (payload: RegisterPayload) => {
    const res = await dataService.register(payload);
    if (res.user) {
      setUser(res.user);
      await refreshData();
      return { ok: true };
    }
    return { ok: false, error: res.error || 'Registration failed.' };
  };

  const logout = async () => {
    await dataService.logout();
    setUser(null);
  };

  const updateProfile = async (updated: UserProfile) => {
    const saved = await dataService.updateProfile(updated);
    setUser(saved);
    setAllUsers(await dataService.listUsers());
  };

  const toggleSaveJob = async (jobId: string) => {
    if (!user) return;
    const next = await dataService.toggleSavedJob(jobId, user.id);
    setSavedJobs(next);
  };

  const submitApplication = async (jobId: string, coverNote: string, matchPercentage: number) => {
    if (!user) return false;
    const next = await dataService.submitApplication({
      jobId,
      userId: user.id,
      applicantName: user.fullName,
      coverNote,
      matchPercentage,
    });
    setApplications(next);
    setActivityLog(dataService.listActivity());
    return true;
  };

  const updateApplicationStatus = async (appId: string, status: ApplicationStatus) => {
    const next = await dataService.updateApplicationStatus(appId, status);
    setApplications(next);
  };

  const saveJobListing = async (job: Omit<JobOpportunity, 'id' | 'createdAt'> & { id?: string }) => {
    const next = await dataService.saveJobListing(job);
    setJobs(next);
    setActivityLog(dataService.listActivity());
  };

  const deleteJobListing = async (jobId: string) => {
    const next = await dataService.deleteJobListing(jobId);
    setJobs(next);
  };

  const requestMentorship = async (mentor: MentorProfile, topic: string, message: string) => {
    if (!user) return false;
    const next = await dataService.createMentorshipRequest({
      mentorId: mentor.id,
      mentorName: mentor.name,
      userId: user.id,
      requesterName: user.fullName,
      topic,
      message,
    });
    setMentorshipRequests(next);
    setActivityLog(dataService.listActivity());
    return true;
  };

  const updateMentorshipStatus = async (
    requestId: string,
    status: MentorshipRequest['status']
  ) => {
    const next = await dataService.updateMentorshipStatus(requestId, status);
    setMentorshipRequests(next);
  };

  const saveResource = async (article: Omit<ResourceArticle, 'id'> & { id?: string }) => {
    const next = await dataService.saveResource(article);
    setResources(next);
    setActivityLog(dataService.listActivity());
  };

  const deleteResource = async (resourceId: string) => {
    const next = await dataService.deleteResource(resourceId);
    setResources(next);
  };

  const createNetworkingPost = async (circle: string, title: string, body: string) => {
    if (!user) return;
    const next = await dataService.addNetworkingPost({
      authorName: user.fullName,
      authorRole: `${user.professionalField} · ${user.country}`,
      circle,
      title,
      body,
    });
    setNetworkingPosts(next);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        allUsers,
        isLoading,
        isSupabaseMode,
        jobs,
        applications,
        savedJobs,
        mentors,
        mentorshipRequests,
        resources,
        networkingPosts,
        activityLog,
        login,
        loginDemoAccount,
        register,
        logout,
        updateProfile,
        toggleSaveJob,
        submitApplication,
        updateApplicationStatus,
        saveJobListing,
        deleteJobListing,
        requestMentorship,
        updateMentorshipStatus,
        saveResource,
        deleteResource,
        createNetworkingPost,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within AppProvider');
  }
  return ctx;
}
