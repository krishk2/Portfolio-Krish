// src/components/guide/guideScript.js
// What the guide says. Each line shows a fake "tool call" first, then the answer.
// Keep every fact in sync with src/data/content.js.
import { personal, projects } from '../../data/content';

const masthishq = projects.find((p) => p.id === 'masthishq');

// the robot's hello, before Krish arrives
export const GREETING = {
  tool: 'assistant.wake()',
  text: "Hi! I'm Krish's Assistant 👋",
};

// said from inside the guide sphere once Krish has taken the stage
export const INTRO = {
  tool: 'agent.handoff("krish")',
  text: "He's here! I'll be your guide. Want a 30-second tour of what Krish builds?",
};

export const SECTIONS = {
  about: {
    tool: 'retrieve("about")',
    text: 'Krish studies CS at RGUKT (GPA 8.81) and is a Siemens Professional Education scholar in mechatronics.',
  },
  experience: {
    tool: 'query("experience")',
    text: 'Three internships: voice pipelines at Glassdata, a traffic graph of 10 Bangalore junctions at Siemens, and email triage at Infosys Springboard (0.90 F1).',
  },
  projects: {
    tool: 'rank(projects)',
    text: 'Top pick: Masthishq, 1st of 8,000+ at Convolve 4.0 Pan-IIT. CallMate answers real phone calls, and Veritas fact-checks with parallel agents.',
    action: masthishq && { label: 'Open Masthishq', project: masthishq },
  },
  accomplishments: {
    tool: 'fetch("awards")',
    text: 'Wins at Convolve 4.0 (1st of 8,000+) and Amaravati Quantum Valley, a Cisco thingQbator grant, Paytm finals, and a Siemens scholarship (1 of 300).',
  },
  contact: {
    tool: 'route("contact")',
    text: 'Hiring for agentic AI? LinkedIn gets the fastest reply, or leave a message right here.',
    action: { label: 'LinkedIn ↗', href: personal.linkedin },
    mood: 'wave',
  },
};

export const TOUR = ['about', 'experience', 'projects', 'accomplishments', 'contact'];

export const TOUR_END = {
  tool: 'agent.done()',
  text: "That's the tour. Thanks for stopping by!",
  action: { label: 'Resume ↗', href: personal.resume },
  mood: 'wave',
};

export const IDLE = {
  tool: 'agent.status()',
  text: 'Still here. Want the quick tour?',
};
