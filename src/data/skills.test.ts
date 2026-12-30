import { describe, expect, it } from 'vitest';
import { skillCategories } from './skills';

// These expectations are written out longhand on purpose. Skills.test.tsx
// iterates over this module to prove the UI renders whatever the data holds,
// which means it cannot notice the data itself shrinking — deleting a skill
// would delete the expectation along with it. Pinning the contents here is what
// makes accidental data loss fail a test.
describe('skillCategories contents', () => {
  it('holds exactly the expected skills, in order', () => {
    expect(skillCategories).toEqual([
      {
        category: 'Backend',
        skills: [
          'Node.js',
          'Express',
          'Serverless Framework',
          'REST APIs',
          'PostgreSQL',
          'Sequelize',
        ],
      },
      {
        category: 'Frontend',
        skills: [
          'React',
          'TypeScript',
          'Redux Toolkit',
          'RTK Query',
        ],
      },
      {
        category: 'Cloud & tools',
        skills: [
          'AWS (Lambda, S3, Cognito)',
          'CI/CD',
          'Jest',
          'Cypress',
          'Claude Code',
          'Codex',
        ],
      },
      {
        category: 'Familiar',
        skills: [
          'Python (FastAPI)',
          'Claude API',
          'RAG',
          'AI agents',
          'MCP',
          'LLM evals',
          'pgvector',
          'Docker',
          'MongoDB',
          'Tailwind CSS',
        ],
      },
    ]);
  });

  it('lists 26 skills in total', () => {
    const total = skillCategories.reduce((n, c) => n + c.skills.length, 0);
    expect(total).toBe(26);
  });
});

describe('skillCategories shape', () => {
  it('exposes the four expected categories in order', () => {
    expect(skillCategories.map((c) => c.category)).toEqual([
      'Backend',
      'Frontend',
      'Cloud & tools',
      'Familiar',
    ]);
  });

  it('gives every category at least one skill', () => {
    for (const { category, skills } of skillCategories) {
      expect(skills.length, `${category} has no skills`).toBeGreaterThan(0);
    }
  });

  it('has no blank or untrimmed entries', () => {
    for (const { category, skills } of skillCategories) {
      expect(category).toBe(category.trim());
      expect(category).not.toBe('');
      for (const skill of skills) {
        expect(skill, 'skill should be trimmed').toBe(skill.trim());
        expect(skill).not.toBe('');
      }
    }
  });

  it('has no duplicate categories', () => {
    const names = skillCategories.map((c) => c.category);
    expect(new Set(names).size).toBe(names.length);
  });

  it('has no duplicate skills within a category', () => {
    for (const { category, skills } of skillCategories) {
      expect(new Set(skills).size, `${category} repeats a skill`).toBe(
        skills.length,
      );
    }
  });
});
