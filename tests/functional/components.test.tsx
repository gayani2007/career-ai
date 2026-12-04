import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import App from '../../src/App';
import { VERIFIED_COLLEGES, VERIFIED_SCHOLARSHIPS } from '../../src/data/verifiedData';
import { AssessmentView } from '../../src/components/AssessmentView';
import { CareersView } from '../../src/components/CareersView';
import { ChatbotView } from '../../src/components/ChatbotView';
import { CollegesView } from '../../src/components/CollegesView';
import { PathwaysView } from '../../src/components/PathwaysView';
import { ScholarshipsView } from '../../src/components/ScholarshipsView';

function mockFetchOnce(data: unknown, ok = true, status = 200) {
  return vi.fn().mockResolvedValue({
    ok,
    status,
    json: async () => data,
  });
}

describe('Functional & Edge-Case UI Tests', () => {
  describe('App Navigation & Homepage', () => {
    it('renders Homepage and navigates via primary CTAs, top nav, and mobile menu', async () => {
      const user = userEvent.setup();
      vi.stubGlobal('fetch', mockFetchOnce({ items: VERIFIED_COLLEGES }));

      render(<App />);

      expect(screen.getByRole('heading', { name: /choose your next step after 10th/i })).toBeInTheDocument();

      await user.click(screen.getByRole('button', { name: /explore careers/i }));
      expect(screen.getByRole('heading', { name: /career exploration/i })).toBeInTheDocument();

      const primaryNav = screen.getByRole('navigation', { name: /primary navigation/i });
      await user.click(within(primaryNav).getByRole('button', { name: 'Pathways' }));
      expect(screen.getByRole('heading', { name: /education pathways after 10th standard/i })).toBeInTheDocument();

      await user.click(screen.getByRole('button', { name: /open navigation menu/i }));
      const mobileNav = screen.getByRole('navigation', { name: /mobile navigation/i });
      await user.click(within(mobileNav).getByRole('button', { name: 'Career Test' }));
      expect(screen.getByRole('heading', { name: /post-10th career reflection test/i })).toBeInTheDocument();
    });

    it('renders resilient fallback UI if a hero image fails to load', () => {
      render(<App />);
      const heroImg = screen.getByAltText(/indian 10th standard students collaborating/i);
      fireEvent.error(heroImg);
      expect(screen.getByText(/indian students planning post-10th pathways/i)).toBeInTheDocument();
    });
  });

  describe('Education Pathways View', () => {
    it('filters by category tabs and updates active pathway details', async () => {
      const user = userEvent.setup();
      render(<PathwaysView />);

      await user.click(screen.getByRole('button', { name: 'Diploma' }));
      expect(screen.getByRole('heading', { name: /POLYTECHNIC: Diploma in Engineering/i })).toBeInTheDocument();

      await user.click(screen.getByRole('button', { name: 'ITI & Vocational' }));
      expect(screen.getByRole('heading', { name: /ITI: Industrial Training Institute/i })).toBeInTheDocument();

      await user.click(screen.getByRole('button', { name: 'All Pathways' }));
      expect(screen.getAllByRole('row').length).toBe(9); // header + 8 pathways
    });
  });

  describe('Career Exploration View', () => {
    it('filters by domain, searches by keyword, and resets empty state cleanly', async () => {
      const user = userEvent.setup();
      render(<CareersView />);

      await user.click(screen.getByRole('button', { name: 'Law & Public Policy' }));
      expect(screen.getByRole('heading', { name: /Law, Judiciary & Public Policy/i })).toBeInTheDocument();

      const searchInput = screen.getByLabelText(/search careers or entrance exams/i);
      await user.type(searchInput, 'zzz_no_match');
      expect(screen.getByText(/no matching career fields found/i)).toBeInTheDocument();

      await user.click(screen.getByRole('button', { name: /reset filters/i }));
      expect(screen.getByRole('heading', { name: /Engineering & Software Technology/i })).toBeInTheDocument();
    });
  });

  describe('College Explorer View', () => {
    it('loads colleges from /api/colleges, applies cascading state/district filters, and resets empty state', async () => {
      const user = userEvent.setup();
      vi.stubGlobal('fetch', mockFetchOnce({ items: VERIFIED_COLLEGES }));

      render(<CollegesView />);

      await waitFor(() => {
        expect(screen.getByText(/Government Polytechnic, Masab Tank/i)).toBeInTheDocument();
      });

      await user.selectOptions(screen.getByLabelText(/filter by state/i), 'Telangana');
      await user.selectOptions(screen.getByLabelText(/filter by course or stream/i), 'Medicine');

      expect(screen.getByText(/Osmania Medical College, Hyderabad/i)).toBeInTheDocument();
      expect(screen.queryByText(/National Institute of Design/i)).not.toBeInTheDocument();

      await user.type(screen.getByLabelText(/search college name or course/i), 'nonexistent_college');
      expect(screen.getByText(/no colleges match the selected filters/i)).toBeInTheDocument();

      await user.click(screen.getByRole('button', { name: /clear all filters/i }));
      expect(screen.getByText(/National Institute of Design/i)).toBeInTheDocument();
    });

    it('displays error state on network failure and recovers when Retry succeeds', async () => {
      const user = userEvent.setup();
      const fetchMock = vi
        .fn()
        .mockRejectedValueOnce(new Error('Network down'))
        .mockResolvedValueOnce({
          ok: true,
          status: 200,
          json: async () => ({ items: VERIFIED_COLLEGES }),
        });
      vi.stubGlobal('fetch', fetchMock);

      render(<CollegesView />);

      await waitFor(() => {
        expect(screen.getByRole('alert')).toHaveTextContent(/unable to load verified college records/i);
      });

      await user.click(screen.getByRole('button', { name: /retry/i }));

      await waitFor(() => {
        expect(screen.getByText(/Government Polytechnic, Masab Tank/i)).toBeInTheDocument();
      });
    });
  });

  describe('Scholarship Finder View', () => {
    it('loads scholarships, filters by provider type, and recovers from failure via Retry', async () => {
      const user = userEvent.setup();
      const fetchMock = vi
        .fn()
        .mockResolvedValueOnce({ ok: false, status: 500, json: async () => ({}) })
        .mockResolvedValueOnce({
          ok: true,
          status: 200,
          json: async () => ({ items: VERIFIED_SCHOLARSHIPS }),
        });
      vi.stubGlobal('fetch', fetchMock);

      render(<ScholarshipsView />);

      await waitFor(() => {
        expect(screen.getByRole('alert')).toHaveTextContent(/unable to load verified scholarship listings/i);
      });

      await user.click(screen.getByRole('button', { name: /retry/i }));

      await waitFor(() => {
        expect(screen.getByText(/Telangana ePASS Post-Matric Scholarship/i)).toBeInTheDocument();
      });

      await user.click(screen.getByRole('button', { name: 'Private / Foundation' }));
      expect(screen.getByText(/Vidyadhan Scholarship/i)).toBeInTheDocument();
      expect(screen.queryByText(/AICTE Pragati/i)).not.toBeInTheDocument();
    });
  });

  describe('AI Career Assessment View', () => {
    it('validates incomplete submission and notifies on max 3 selection cap', async () => {
      const user = userEvent.setup();
      render(<AssessmentView onNavigate={vi.fn()} onAskChatbot={vi.fn()} />);

      await user.click(screen.getByRole('button', { name: /generate ai career suggestions/i }));
      expect(screen.getByRole('alert')).toHaveTextContent(/select at least 1 interest area/i);

      // Select 4 interests -> 4th triggers clear max-3 notice
      await user.click(screen.getByRole('button', { name: /building apps, circuits/i }));
      await user.click(screen.getByRole('button', { name: /biology, human health/i }));
      await user.click(screen.getByRole('button', { name: /business, money/i }));
      await user.click(screen.getByRole('button', { name: /law, debating/i }));

      expect(screen.getByRole('status')).toHaveTextContent(/choose up to 3 options/i);
    });

    it('submits valid assessment, renders AI suggestions with disclaimer, and hands off questions to chatbot', async () => {
      const user = userEvent.setup();
      const onAskChatbot = vi.fn();

      vi.stubGlobal(
        'fetch',
        mockFetchOnce({
          generatedBy: 'Gemini AI Recommendation',
          result: {
            reflectionSummary: 'Strong aptitude for analytical technology.',
            disclaimer: 'This reflection does not definitively determine your future.',
            recommendedPathways: [
              {
                pathwayCode: 'MPC',
                pathwayTitle: 'Intermediate MPC',
                whyItFits: 'Fits Mathematics and Physics.',
                keySubjectsAndExams: 'Maths, Physics, Chemistry; TG EAPCET',
              },
            ],
            careerSuggestions: [
              {
                careerTitle: 'Computer Engineering',
                explanation: 'Aligns with logical problem solving.',
                nextStepsAfter10th: 'Join MPC or Polytechnic CSE.',
              },
            ],
            practicalQuestionsToExplore: ['How does Polytechnic CSE compare to MPC?'],
          },
        })
      );

      render(<AssessmentView onNavigate={vi.fn()} onAskChatbot={onAskChatbot} />);

      await user.click(screen.getByRole('button', { name: /building apps, circuits/i }));
      await user.click(screen.getByRole('button', { name: 'Mathematics' }));
      await user.click(screen.getByRole('button', { name: /logical & analytical/i }));
      await user.click(screen.getByRole('button', { name: /desk-based analytical/i }));

      await user.click(screen.getByRole('button', { name: /generate ai career suggestions/i }));

      await waitFor(() => {
        expect(screen.getByText(/strong aptitude for analytical technology/i)).toBeInTheDocument();
      });

      expect(screen.getByText(/does not definitively determine your future/i)).toBeInTheDocument();

      await user.click(screen.getByRole('button', { name: /how does polytechnic cse compare to mpc/i }));
      expect(onAskChatbot).toHaveBeenCalledWith('How does Polytechnic CSE compare to MPC?');
    });
  });

  describe('AI Career Chatbot View', () => {
    it('sends messages, renders formatted text safely against XSS strings, and recovers via Retry on error', async () => {
      const user = userEvent.setup();
      const fetchMock = vi
        .fn()
        .mockRejectedValueOnce(new Error('Offline'))
        .mockResolvedValueOnce({
          ok: true,
          status: 200,
          json: async () => ({
            reply: '**MPC** is great for engineering.\n\n- Check TSBIE portal\n- Ignore <script>alert(1)</script>',
            sourceType: 'AI-Generated Guidance',
          }),
        });
      vi.stubGlobal('fetch', fetchMock);

      const { container } = render(<ChatbotView />);

      const input = screen.getByLabelText(/ask a career question/i);
      await user.type(input, 'Compare MPC and CEC');
      await user.click(screen.getByRole('button', { name: /send/i }));

      await waitFor(() => {
        expect(screen.getByRole('alert')).toHaveTextContent(/network error/i);
      });

      await user.click(screen.getByRole('button', { name: /retry/i }));

      await waitFor(() => {
        expect(screen.getByText(/is great for engineering/i)).toBeInTheDocument();
      });

      // Ensure raw <script> tag is never injected as executable DOM node
      expect(container.querySelector('script')).toBeNull();
      expect(screen.getByText(/<script>alert\(1\)<\/script>/)).toBeInTheDocument();

      await user.click(screen.getByRole('button', { name: /new chat/i }));
      expect(screen.getByText(/conversation cleared/i)).toBeInTheDocument();
    });
  });

  describe('App End-to-End Cross-View Journeys & Footer Navigation', () => {
    it('navigates through Home cards, Footer links, Colleges, Scholarships, and AI Guide', async () => {
      const user = userEvent.setup();
      vi.stubGlobal(
        'fetch',
        vi.fn().mockImplementation(async (url: string) => {
          if (String(url).includes('/api/colleges')) {
            return { ok: true, status: 200, json: async () => ({ items: VERIFIED_COLLEGES }) };
          }
          if (String(url).includes('/api/scholarships')) {
            return { ok: true, status: 200, json: async () => ({ items: VERIFIED_SCHOLARSHIPS }) };
          }
          return { ok: true, status: 200, json: async () => ({}) };
        })
      );

      render(<App />);

      // HomeView bento card -> Pathways
      await user.click(screen.getByRole('button', { name: /compare all 8 pathways/i }));
      expect(screen.getByRole('heading', { name: /education pathways after 10th standard/i })).toBeInTheDocument();

      // Brand wordmark returns Home
      await user.click(screen.getByRole('button', { name: 'CareerPath' }));
      expect(screen.getByRole('heading', { name: /choose your next step after 10th/i })).toBeInTheDocument();

      // HomeView shortcut -> Scholarships
      const main = screen.getByRole('main');
      await user.click(within(main).getByRole('button', { name: 'Scholarships' }));
      await waitFor(() => {
        expect(screen.getByText(/Telangana ePASS Post-Matric Scholarship/i)).toBeInTheDocument();
      });

      // Footer navigation -> Colleges
      const footer = screen.getByRole('contentinfo');
      await user.click(within(footer).getByRole('button', { name: 'Colleges' }));
      await waitFor(() => {
        expect(screen.getByText(/Government Polytechnic, Masab Tank/i)).toBeInTheDocument();
      });

      // Top bar Ask AI Guide CTA
      await user.click(screen.getByRole('button', { name: 'Ask AI Guide' }));
      expect(screen.getByRole('heading', { name: /ask the ai career guide/i })).toBeInTheDocument();
    });

    it('handles AssessmentView API error state and Retake Reflection flow', async () => {
      const user = userEvent.setup();
      const onNavigate = vi.fn();

      const fetchMock = vi
        .fn()
        .mockResolvedValueOnce({
          ok: false,
          status: 503,
          json: async () => ({ error: 'Gemini AI guidance is currently unavailable.' }),
        })
        .mockResolvedValueOnce({
          ok: true,
          status: 200,
          json: async () => ({
            generatedBy: 'Gemini AI Recommendation',
            result: {
              reflectionSummary: 'Balanced interest in Commerce and Law.',
              disclaimer: 'A short quiz is only a reflection.',
              recommendedPathways: [
                {
                  pathwayCode: 'CEC',
                  pathwayTitle: 'Intermediate CEC',
                  whyItFits: 'Fits Civics and Commerce.',
                  keySubjectsAndExams: 'Civics, Economics, Commerce; CLAT / DOST',
                },
              ],
              careerSuggestions: [
                {
                  careerTitle: 'Corporate Law',
                  explanation: 'Matches reading and debating.',
                  nextStepsAfter10th: 'Join CEC or HEC.',
                },
              ],
              practicalQuestionsToExplore: ['How to prepare for CLAT?'],
            },
          }),
        });
      vi.stubGlobal('fetch', fetchMock);

      render(<AssessmentView onNavigate={onNavigate} onAskChatbot={vi.fn()} />);

      await user.click(screen.getByRole('button', { name: /business, money/i }));
      await user.click(screen.getByRole('button', { name: 'Social Studies / Civics' }));
      await user.click(screen.getByRole('button', { name: /clear writing, reading/i }));
      await user.click(screen.getByRole('button', { name: /working with people/i }));
      await user.type(screen.getByLabelText(/anything specific on your mind/i), 'Interested in Law');

      // First submit hits 503 error
      await user.click(screen.getByRole('button', { name: /generate ai career suggestions/i }));
      await waitFor(() => {
        expect(screen.getByRole('alert')).toHaveTextContent(/currently unavailable/i);
      });

      // Second submit succeeds
      await user.click(screen.getByRole('button', { name: /generate ai career suggestions/i }));
      await waitFor(() => {
        expect(screen.getByText(/balanced interest in commerce and law/i)).toBeInTheDocument();
      });

      await user.click(screen.getByRole('button', { name: /verify official rules in pathways/i }));
      expect(onNavigate).toHaveBeenCalledWith('pathways');

      await user.click(screen.getByRole('button', { name: /retake reflection/i }));
      expect(screen.getByRole('button', { name: /generate ai career suggestions/i })).toBeInTheDocument();
    });
  });
});
