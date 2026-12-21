/**
 * Crest International Schools case study: content and screenshots.
 * Every number here comes from Crest's own admin and teachers (December 2026).
 */
import stu1 from '../assets/shots/stu1.jpg';
import stu2 from '../assets/shots/stu2.jpg';
import stu3 from '../assets/shots/stu3.jpg';
import res1 from '../assets/shots/res1.jpg';
import res2 from '../assets/shots/res2.jpg';
import res3 from '../assets/shots/res3.jpg';
import res4 from '../assets/shots/res4.jpg';
import att1 from '../assets/shots/att1.jpg';
import att2 from '../assets/shots/att2.jpg';
import att3 from '../assets/shots/att3.jpg';
import att4 from '../assets/shots/att4.jpg';
import fee1 from '../assets/shots/fee1.jpg';
import fee2 from '../assets/shots/fee2.jpg';

/** One screen from each area, used for the cycling phones. */
export const heroShots = [
  { img: stu1, label: 'Student data' },
  { img: res4, label: 'Results and report sheets' },
  { img: att2, label: 'Attendance' },
  { img: fee2, label: 'Fees and clearance' },
];

/** Four areas of the portal, each with its own cycling phone. */
export const modules = [
  {
    title: 'Student data',
    text: 'Every student record in one place, easy to find and update.',
    shots: [stu1, stu2, stu3],
    t: 3.8,
    s: -0.6,
  },
  {
    title: 'Results and report sheets',
    text: 'Marks are entered from any phone. Report sheets are ready sooner, with fewer mistakes.',
    shots: [res1, res2, res3, res4],
    t: 3.8,
    s: -1.2,
  },
  {
    title: 'Attendance',
    text: 'Mark present or absent in a few taps, record holidays and events, and see a summary for every class and term.',
    shots: [att1, att2, att3, att4],
    t: 3.8,
    s: -1.8,
  },
  {
    title: 'Fees and clearance',
    text: 'Mark fees cleared with one switch, filter by class and term, and control access to results.',
    shots: [fee1, fee2],
    t: 3.8,
    s: -2.4,
  },
];

export const glance = [
  { label: 'Client', value: 'Crest International Schools' },
  { label: 'What we built', value: 'A school management portal' },
  { label: 'Covers', value: 'Student data, results, attendance, fees' },
  { label: 'Used by', value: '33 teachers, 262 students' },
];

export const process = [
  { title: 'Listen', text: 'We asked admin and teachers how results work today, and where it hurts.' },
  { title: 'Build around the school', text: "We built the portal to match Crest's routines, not the other way round." },
  { title: 'Try it with real users', text: 'Teachers and admin used it for real work and told us what to change.' },
  { title: 'Refine and support', text: 'We kept improving it from feedback, and we keep it running.' },
];

/** From Crest's admin. */
export const beforeAfter = [
  { what: 'Finishing report sheets after the last exam paper', before: '5 to 7 days', now: '1 to 2 days' },
  { what: 'Finding a past report sheet for a parent', before: 'A day or more', now: 'Under a minute' },
  { what: 'Report sheets corrected for mistakes in marks', before: 'Sometimes', now: 'Never' },
];

export const adminChanges = [
  'Report sheets are ready sooner',
  'Teachers save a lot of time',
  'Fewer mistakes in marks',
  'Records are easier to find',
];

export const stats = [
  { n: '262', label: 'students' },
  { n: '33', label: 'teachers' },
  { n: '9', label: 'months, built with the school' },
];

export const quote = {
  text: 'Compiling results before the portal was hectic. I had to follow up with staff during working hours to make sure they were on it. Now, from my phone, anywhere, anytime, I can check the progress of results compilation.',
  who: 'Shadrach Okwori, Director, Crest International Schools',
};

/** Teacher survey: 17 of 33 teachers answered, December 2026. */
export const survey = {
  answered: 17,
  total: 33,
  headline: [
    { n: '17 of 17', label: 'teachers enter results from their phone' },
    { n: '16 of 17', label: 'say the portal is much better than the old way. The other one says a little better.' },
    { n: '15 of 17', label: 'find the portal easy or very easy to use' },
    { n: '11 of 13', label: "who could compare say a class's results now take less time" },
  ],
  note: "Thirteen teachers could compare how long a class's results took before and now. Eleven said less time, two said about the same, and none said longer. The other four were not sure of one of the times.",
  likes: [
    { label: 'Saves time', n: 14 },
    { label: 'Work from my phone', n: 13 },
    { label: 'Fewer mistakes', n: 3 },
    { label: 'Easy to find old records', n: 3 },
    { label: 'No more lost results', n: 2 },
  ],
  asks: [
    'Correct a mark or an attendance entry after saving it',
    'Keep weekends out of the attendance register',
    'Show where you stopped when marking attendance',
    'List students in alphabetical order',
    'Show student photos next to their results',
    'Let subject teachers see only their own subject',
  ],
};
