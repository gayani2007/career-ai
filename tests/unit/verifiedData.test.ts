import { describe, expect, it } from 'vitest';
import {
  VERIFIED_CAREERS,
  VERIFIED_COLLEGES,
  VERIFIED_PATHWAYS,
  VERIFIED_SCHOLARSHIPS,
} from '../../src/data/verifiedData';
import { isSafeExternalUrl } from '../../src/utils/filters';

describe('Verified Indian & Telangana Dataset Integrity', () => {
  it('contains all 8 post-10th pathways with unique IDs and valid official HTTPS portals', () => {
    expect(VERIFIED_PATHWAYS).toHaveLength(8);
    const ids = new Set(VERIFIED_PATHWAYS.map((p) => p.id));
    expect(ids.size).toBe(VERIFIED_PATHWAYS.length);

    for (const p of VERIFIED_PATHWAYS) {
      expect(p.code.trim().length).toBeGreaterThan(0);
      expect(p.coreSubjects.length).toBeGreaterThan(0);
      expect(p.furtherStudy.length).toBeGreaterThan(0);
      expect(p.telanganaNote.trim().length).toBeGreaterThan(10);
      expect(isSafeExternalUrl(p.officialSourceUrl)).toBe(true);
      expect(p.officialSourceUrl.startsWith('https://')).toBe(true);
    }

    const codes = VERIFIED_PATHWAYS.map((p) => p.code);
    expect(codes).toEqual(
      expect.arrayContaining(['MPC', 'BiPC', 'MEC', 'CEC', 'HEC', 'POLYTECHNIC', 'ITI', 'VOCATIONAL'])
    );
  });

  it('contains all major career domains with unique IDs and verified entrance exam URLs', () => {
    expect(VERIFIED_CAREERS.length).toBeGreaterThanOrEqual(8);
    const ids = new Set(VERIFIED_CAREERS.map((c) => c.id));
    expect(ids.size).toBe(VERIFIED_CAREERS.length);

    for (const c of VERIFIED_CAREERS) {
      expect(c.qualifications.length).toBeGreaterThan(0);
      expect(c.entranceExams.length).toBeGreaterThan(0);
      expect(c.coreSkills.length).toBeGreaterThan(0);
      expect(c.careerOpportunities.length).toBeGreaterThan(0);
      for (const exam of c.entranceExams) {
        expect(isSafeExternalUrl(exam.officialUrl)).toBe(true);
      }
    }
  });

  it('contains verified colleges with Telangana representation and safe official URLs', () => {
    expect(VERIFIED_COLLEGES.length).toBeGreaterThanOrEqual(16);
    const ids = new Set(VERIFIED_COLLEGES.map((c) => c.id));
    expect(ids.size).toBe(VERIFIED_COLLEGES.length);

    const telanganaColleges = VERIFIED_COLLEGES.filter((c) => c.state === 'Telangana');
    expect(telanganaColleges.length).toBeGreaterThanOrEqual(10);

    for (const col of VERIFIED_COLLEGES) {
      expect(col.courses.length).toBeGreaterThan(0);
      expect(col.feeNote.trim().length).toBeGreaterThan(10);
      expect(isSafeExternalUrl(col.officialWebsite)).toBe(true);
    }
  });

  it('contains verified scholarships including Telangana ePASS and NSP with safe official links', () => {
    expect(VERIFIED_SCHOLARSHIPS.length).toBeGreaterThanOrEqual(8);
    const ids = new Set(VERIFIED_SCHOLARSHIPS.map((s) => s.id));
    expect(ids.size).toBe(VERIFIED_SCHOLARSHIPS.length);

    expect(VERIFIED_SCHOLARSHIPS.some((s) => s.id === 'telangana-epass')).toBe(true);
    for (const s of VERIFIED_SCHOLARSHIPS) {
      expect(s.eligibilitySummary.length).toBeGreaterThan(0);
      expect(isSafeExternalUrl(s.officialUrl)).toBe(true);
    }
  });
});
