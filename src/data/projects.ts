export type Project = {
  title: string;
  description: string;
  tags: string[];
  image: string;
  link?: string;
  repo?: string;
  note?: string; // shown next to the links, e.g. why there is no code link
};

export const projects: Project[] = [
  {
    title: 'Animonio',
    description:
      'A studio for animated films that runs on your own computer. You write what the characters say and do in one YAML file, and it renders a finished video with voices, lip sync, music and captions. Change one line and only that line is spoken again.',
    tags: ['Python', 'Docker', 'Ansible', 'Blender', 'Text to speech', 'GitHub Actions'],
    image: '/images/animonio.webp',
    note: 'Private while I prepare the open-source release',
  },
  {
    title: 'Glucose Guardian',
    description:
      'A bedside display and night alarm for continuous glucose readings, running on a Raspberry Pi. It shows the current value, the trend and the last three hours, and it sounds an alarm when readings go out of range or stop arriving. A built-in simulator lets me test it without hardware. It is a prototype, not a certified medical device.',
    tags: ['Python', 'Raspberry Pi', 'systemd', 'Linux', 'Pytest', 'GitHub Actions'],
    image: '/images/glucose-guardian.png',
    note: 'Proprietary, in development. Screenshot shows simulated data.',
  },
  {
    title: 'Cinnamon & Sugar',
    description:
      'Website for a family-run Greek bakery in Berlin, in German, English and Greek. The pages are prerendered by a small Node.js build script, with no framework, no database and no third-party assets, so the site also works without JavaScript.',
    tags: ['JavaScript', 'HTML', 'CSS', 'Node.js', 'Cloudflare Pages'],
    image: '/images/cinnamon-sugar.webp',
    link: 'https://cinnamon-und-sugar.de',
  },
  {
    title: 'AWS Grocery App Infrastructure v2',
    description:
      'A multi-AZ AWS environment in modular Terraform: an EC2 Auto Scaling Group behind a load balancer, PostgreSQL on RDS in private subnets, least-privilege IAM and CloudWatch alarms. GitHub Actions builds the Docker images, and EventBridge, Step Functions and Lambda handle database backup and restore.',
    tags: ['AWS', 'Terraform', 'Docker', 'GitHub Actions', 'RDS', 'Step Functions', 'Lambda', 'CloudWatch'],
    image: '/images/high_level_infra.png',
    repo: 'https://github.com/evangelostsak/AWS_Grocery_v2',
  },
  {
    title: 'Movieland',
    description:
      'A Flask web app for personal movie collections, with user accounts, likes, profile pictures and movie details from the OMDb API. The repository includes Terraform modules and scripts to deploy it on AWS.',
    tags: ['Python', 'Flask', 'SQLAlchemy', 'PostgreSQL', 'Docker', 'AWS', 'Terraform'],
    image: '/images/movieland.png',
    link: 'https://evangelostsak.pythonanywhere.com/',
    repo: 'https://github.com/evangelostsak/Movieland',
  },
  {
    title: 'AWS Grocery App Infrastructure MVP',
    description:
      'The first version of the grocery infrastructure: a VPC across three availability zones, an Auto Scaling Group behind a load balancer, RDS with a read replica, and CloudWatch alarms that notify through SNS.',
    tags: ['AWS', 'Terraform', 'RDS', 'CloudWatch', 'SNS'],
    image: '/images/grocery.png',
    repo: 'https://github.com/evangelostsak/AWS_grocery_mvp',
  },
];
