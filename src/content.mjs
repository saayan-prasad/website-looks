// Everything the looks say lives here, so a change reaches all of them.
// TODO-FILL marks a placeholder that must be filled before anything is published.
// Kept off on purpose: all research (including topics), the phone number, the ML projects.

export const TODO = 'TODO-FILL';

export const me = {
  name: 'Saayan Prasad',
  first: 'Saayan',
  initials: 'SP',
  short: 'I study math and physics at Carleton College, and I like building things people actually use.',
  long: 'I’m a math and physics major at Carleton College, class of 2028. I compete in programming contests, help other people get better at them, and build software for real people: my pool league uses a tournament tracker I wrote.',
  looking: 'Looking for a Summer 2027 internship in software, quant or machine learning.',
  place: 'Northfield, Minnesota',
  school: 'Carleton College',
  photo: null, // TODO-FILL: photo
};

export const links = {
  github: { label: 'GitHub', href: 'https://github.com/saayan-prasad', handle: 'saayan-prasad' },
  linkedin: { label: 'LinkedIn', href: '#TODO-FILL-linkedin', handle: 'LinkedIn', todo: true },
  atcoder: { label: 'AtCoder', href: 'https://atcoder.jp/users/saayan_007', handle: 'saayan_007' },
  codeforces: { label: 'Codeforces', href: '#TODO-FILL-codeforces', handle: 'Codeforces', todo: true },
};
export const email = { href: '#TODO-FILL-email', shown: 'your.email@TODO-FILL', todo: true };

export const nav = [
  { label: 'Projects', href: '#projects' },
  { label: 'Writing', href: '#writing' },
  { label: 'CV', href: '#cv' },
];

export const featured = {
  key: 'cueball',
  name: 'Cue Ball',
  kicker: 'Live tournament tracker',
  line: 'A tournament tracker for casual pool leagues: the organizer taps the winner, and every phone updates live.',
  why: 'The trackers my leagues used were either insecure or too complicated for an organizer who isn’t technical, so I built a simpler one. A league uses it every week.',
  points: [
    'Double-elimination brackets that handle odd numbers of players without byes',
    'Late arrivals, withdrawals, and undoing any result without changing games already played',
    'Glicko-2 ratings, a big-screen view, share links with QR codes, and 11 color themes',
    'Security rules on the server decide who can change what; tests run on every push',
  ],
  tags: ['TypeScript', 'Firebase', 'Vite', 'CI'],
  year: '2026',
  live: 'https://cueball-tuesdays.web.app',
  code: 'https://github.com/saayan-prasad/cue-ball',
};

export const projects = [
  {
    key: 'othello', name: 'Othello', year: '2026', tags: ['JavaScript', 'Tests'],
    line: 'Two-player Othello in the browser, with chess clocks, increments, undo and sound.',
    live: 'https://saayan-prasad.github.io/othello-game/', code: 'https://github.com/saayan-prasad/othello-game',
  },
  {
    key: 'mines', name: 'Minesweeper', year: '2026', tags: ['JavaScript', 'Tests'],
    line: 'Classic Minesweeper with custom boards, chording, touch controls and a safe first click.',
    live: 'https://saayan-prasad.github.io/minesweeper-game/', code: 'https://github.com/saayan-prasad/minesweeper-game',
  },
  {
    key: 'cp', name: 'Competitive programming', year: 'ongoing', tags: ['C++'],
    line: 'My algorithm library, 162 CSES problems, and past Indian olympiad problems, solved and organized.',
    code: 'https://github.com/saayan-prasad/competitive-programming',
  },
];

export const awards = [
  { what: 'ICPC regional bronze medal', detail: 'and a national honorable mention', year: '2025', short: 'ICPC bronze' },
  { what: 'Indian National Olympiad in Informatics silver medal', detail: 'top 30 in India; national training camp', year: '2023', short: 'INOI silver' },
  { what: 'MetaCTF, 5th place', detail: 'Cybersports security contest', year: '2024', short: 'MetaCTF 5th' },
];

export const experience = [
  { role: 'Software developer', org: 'Carleton College Academic Technologies', when: '2025–2026', start: 2025,
    line: 'Helped design web apps for experiments run by the psychology department.' },
  { role: 'Math tutor and physics problem-solving facilitator', org: 'Carleton College', when: '2025–now', start: 2025,
    line: 'Tutor students in introductory math and physics.' },
  { role: 'ICPC competitor and organizer', org: 'Carleton College', when: '2025–2026', start: 2025,
    line: 'Ran team meetings, weekly practice contests and problem sets.' },
  { role: 'Olympiad trainee and mentor', org: 'Chennai Mathematical Institute', when: '2022–2023', start: 2022,
    line: 'Helped prepare weekly contests on Codeforces and mentored students.' },
];

export const education = [
  { what: 'B.A. in Mathematics and Physics', where: 'Carleton College', when: 'expected 2028' },
  { what: 'Budapest Semesters in Mathematics, Highest Honors', where: 'Budapest, Hungary', when: 'Fall 2026' },
];

export const skills = ['Python', 'C++', 'TypeScript', 'Java', 'Git and CI', 'Firebase', 'NumPy and SciPy', 'Linux', 'LaTeX'];

// Sample titles only, to show the layout. Replace with real posts.
export const writing = [
  { title: 'What a pub league taught me about simple software', date: 'sample', blurb: 'Designing for people who are holding a drink.' },
  { title: 'Undoing a result without rewriting the past', date: 'sample', blurb: 'How the bracket keeps played games fixed.' },
  { title: 'What makes a good contest problem', date: 'sample', blurb: 'Notes from preparing weekly contests.' },
];
export const writingNote = 'Sample titles: real posts coming.';
