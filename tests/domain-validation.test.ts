import { isAllowedCollegeEmail, DEFAULT_APPROVED_DOMAINS } from '../src/lib/validation';

describe('SRM University Email Domain Validation', () => {
  it('should accept valid official SRM University domains across all campuses', () => {
    expect(isAllowedCollegeEmail('student@srmist.edu.in')).toBe(true);
    expect(isAllowedCollegeEmail('aarav.sharma@srmist.edu.in')).toBe(true);
    expect(isAllowedCollegeEmail('student@srmap.edu.in')).toBe(true);
    expect(isAllowedCollegeEmail('student@srmuniversity.ac.in')).toBe(true);
    expect(isAllowedCollegeEmail('student@srmus.edu.in')).toBe(true);
  });

  it('should accept campus subdomains of SRM Institute of Science and Technology', () => {
    expect(isAllowedCollegeEmail('faculty@ktr.srmuniv.ac.in')).toBe(true);
    expect(isAllowedCollegeEmail('student@rmp.srmist.edu.in')).toBe(true);
    expect(isAllowedCollegeEmail('dept@vdp.srmist.edu.in')).toBe(true);
    expect(isAllowedCollegeEmail('lab@ncr.srmuniv.ac.in')).toBe(true);
  });

  it('should reject non-SRM university emails because access is exclusive to SRM students', () => {
    expect(isAllowedCollegeEmail('student@stanford.edu')).toBe(false);
    expect(isAllowedCollegeEmail('alice@mit.edu')).toBe(false);
    expect(isAllowedCollegeEmail('student@vitstudent.ac.in')).toBe(false);
    expect(isAllowedCollegeEmail('student@du.ac.in')).toBe(false);
    expect(isAllowedCollegeEmail('student@manipal.edu')).toBe(false);
    expect(isAllowedCollegeEmail('student@iitb.ac.in')).toBe(false);
    expect(isAllowedCollegeEmail('student@annauniv.edu')).toBe(false);
  });

  it('should reject non-educational personal emails', () => {
    expect(isAllowedCollegeEmail('scammer@gmail.com')).toBe(false);
    expect(isAllowedCollegeEmail('user@yahoo.com')).toBe(false);
    expect(isAllowedCollegeEmail('badactor@outlook.com')).toBe(false);
    expect(isAllowedCollegeEmail('fake@hotmail.com')).toBe(false);
    expect(isAllowedCollegeEmail('test@proton.me')).toBe(false);
  });

  it('should handle invalid or malformed email strings gracefully', () => {
    expect(isAllowedCollegeEmail('')).toBe(false);
    expect(isAllowedCollegeEmail('notanemail')).toBe(false);
    expect(isAllowedCollegeEmail('user@')).toBe(false);
  });
});
