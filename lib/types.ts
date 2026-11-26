export type Scholarship = {
 id: string; title: string; provider: string; summary: string | null; description: string | null;
 scholarship_type: string | null; provider_type: 'Government'|'Private'|null; states: string[]; education_levels: string[]; courses: string[];
 college_categories: string[]; income_limit: number | null; minimum_percentage: number | null;
 eligible_categories: string[]; amount: string | null; application_start: string | null; deadline: string | null;
 documents: string[]; instructions: string | null; application_url: string | null; source_url: string;
 last_verified_at: string | null; verification_status: 'unverified'|'source_checked'|'verified';
 is_published: boolean; is_public_preview: boolean; created_at: string;
};
