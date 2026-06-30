/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface JobOpening {
  id: string;
  title: string;
  department: 'AI & Machine Learning' | 'Software Engineering' | 'Data Engineering' | 'Design & HMI' | 'Cloud & DevOps';
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Remote';
  experience: 'Entry' | 'Mid-level' | 'Senior' | 'Lead';
  salaryRange: string;
  description: string;
  requirements: string[];
  benefits: string[];
}

export interface CareerApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  fullName: string;
  email: string;
  phone: string;
  linkedin?: string;
  portfolio?: string;
  skills: string[];
  coverLetter: string;
  resumeFileName: string;
  resumeContent?: string; // Text content of uploaded resume
  status: 'Received' | 'Reviewing' | 'Shortlisted' | 'Archived';
  appliedAt: string;
}

export interface ClientInquiry {
  id: string;
  clientName: string;
  companyName?: string;
  email: string;
  phone?: string;
  projectType: 'Data Analytics' | 'SaaS Development' | 'Cloud Architecture' | 'Agentic AI' | 'Web/Mobile App' | 'HMI Interface' | 'Other';
  budgetRange: string;
  timeline: string;
  description: string;
  status: 'New' | 'Contacted' | 'Proposal' | 'Archived';
  submittedAt: string;
}
