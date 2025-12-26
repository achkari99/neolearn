import { LucideIcon, Terminal, Brain, Trophy, Zap, Code, Layout, Target, BookOpen, Star } from "lucide-react";

export interface User {
  name: string;
  level: number;
  xp: number;
  streak: number;
  rank: string;
}

export interface Quest {
  id: string;
  title: string;
  xp: number;
  completed: boolean;
  type: "daily" | "weekly" | "challenge";
}

export interface Unit {
  id: string;
  title: string;
  description: string;
  duration: string;
  type: "code" | "concept" | "project";
  mastery: number;
  locked: boolean;
}

export interface SkillNode {
  id: string;
  label: string;
  x: number;
  y: number;
  status: "locked" | "unlocked" | "mastered";
  connections: string[];
}

export const MOCK_USER: User = {
  name: "Alex",
  level: 12,
  xp: 12450,
  streak: 14,
  rank: "Code Weaver",
};

export const MOCK_QUESTS: Quest[] = [
  { id: "1", title: "Complete 'React Hooks' Unit", xp: 500, completed: false, type: "daily" },
  { id: "2", title: "Maintain 3-day Streak", xp: 150, completed: true, type: "daily" },
  { id: "3", title: "Debug 5 Code Snippets", xp: 1000, completed: false, type: "weekly" },
];

export const MOCK_UNITS: Unit[] = [
  { id: "u1", title: "The React Render Cycle", description: "Understand how React updates the DOM.", duration: "5 min", type: "concept", mastery: 100, locked: false },
  { id: "u2", title: "State vs. Refs", description: "When to re-render and when to persist.", duration: "8 min", type: "code", mastery: 40, locked: false },
  { id: "u3", title: "Effect Dependencies", description: "Mastering the dependency array.", duration: "10 min", type: "code", mastery: 0, locked: true },
  { id: "u4", title: "Custom Hooks", description: "Extracting logic for reuse.", duration: "15 min", type: "project", mastery: 0, locked: true },
];

export const SKILL_TREE: SkillNode[] = [
  { id: "s1", label: "JS Fundamentals", x: 50, y: 50, status: "mastered", connections: ["s2", "s3"] },
  { id: "s2", label: "DOM Manipulation", x: 150, y: 50, status: "mastered", connections: ["s4"] },
  { id: "s3", label: "Async JS", x: 100, y: 150, status: "unlocked", connections: ["s4", "s5"] },
  { id: "s4", label: "React Core", x: 250, y: 100, status: "locked", connections: ["s6"] },
  { id: "s5", label: "API Fetching", x: 200, y: 200, status: "locked", connections: [] },
  { id: "s6", label: "Advanced State", x: 350, y: 100, status: "locked", connections: [] },
];
