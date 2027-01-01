export type Contribution = {
  project: string;
  title: string;
  href: string;
};

// Merged pull requests in public repositories only.
export const contributions: Contribution[] = [
  {
    project: 'Infinito.Nexus',
    title: 'WireGuard over IPv6, so clients reach a hub without a public IPv4 address',
    href: 'https://github.com/infinito-nexus/core/pull/3338',
  },
  {
    project: 'Infinito.Nexus',
    title: 'One Dockerized WireGuard role, tested end to end on fresh hosts',
    href: 'https://github.com/infinito-nexus/core/pull/323',
  },
  {
    project: 'Infinito.Nexus',
    title: 'OpenBao secrets manager with Keycloak and LDAP sign-in',
    href: 'https://github.com/infinito-nexus/core/pull/611',
  },
  {
    project: 'Infinito.Nexus',
    title: 'OpenPost publishing desk with a Fediverse crossposter',
    href: 'https://github.com/infinito-nexus/core/pull/1210',
  },
  {
    project: 'OpenPost',
    title: 'Setting that lets self-hosters allow chosen private networks',
    href: 'https://github.com/getopenpost/openpost/pull/534',
  },
  {
    project: 'matrix-docker-ansible-deploy',
    title: 'Synapse metrics, manhole and replication listeners on IPv6',
    href: 'https://github.com/spantaleev/matrix-docker-ansible-deploy/pull/5988',
  },
];
