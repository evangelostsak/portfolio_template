export type LinkItem = {
  label: string;
  href: string;
};

export type Profile = {
  name: string;
  role: string;
  summary: string;
  location: string;
  email: string;
  lookingFor: string;
  avatar: string;
  siteUrl: string;
  resumeUrl: string;
  skills: { group: string; items: string[] }[];
  languages: string[];
  links: LinkItem[];
};

export const profile: Profile = {
  name: 'Evangelos Tsakoudis',
  role: 'Cloud & DevSecOps Engineer',
  summary:
    'AWS-certified DevSecOps engineer in Berlin. I build and run cloud and self-hosted infrastructure with Terraform, Ansible and Docker, and I test deployments end to end before they reach a server. At Infinito.Nexus I work on an open-source platform that puts self-hosted apps behind a single login.',
  location: 'Berlin, Germany',
  email: 'baggtsak55@gmail.com',
  lookingFor: 'Full-Time, Part-Time Roles',
  avatar: '/images/profile.png',
  siteUrl: 'https://evangelostsak.com',
  resumeUrl: '/resume',
  skills: [
    {
      group: 'Cloud & infrastructure',
      items: ['AWS', 'Terraform', 'Ansible', 'Docker', 'Kubernetes (EKS)', 'Linux'],
    },
    {
      group: 'CI/CD & testing',
      items: ['GitHub Actions', 'GitLab CI', 'Jenkins', 'Terratest', 'Pytest', 'Playwright'],
    },
    {
      group: 'Security & networking',
      items: ['IAM', 'Keycloak', 'LDAP', 'OpenBao', 'WireGuard', 'Caddy'],
    },
    {
      group: 'Observability',
      items: ['CloudWatch', 'Prometheus', 'Grafana', 'Elastic Stack'],
    },
    {
      group: 'Languages & data',
      items: ['Python', 'Go', 'Bash', 'JavaScript', 'SQL', 'PostgreSQL', 'Flask', 'Django'],
    },
  ],
  languages: ['Greek (native)', 'English (C1)', 'German (C1)'],
  links: [
    { label: 'GitHub', href: 'https://github.com/evangelostsak' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/evangelos-tsakoudis' },
    { label: 'Email', href: 'mailto:baggtsak55@gmail.com' },
  ],
};
