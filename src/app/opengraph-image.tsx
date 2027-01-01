import { ImageResponse } from 'next/og';
import { profile } from '../data/profile';

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 96,
          background: 'linear-gradient(135deg, #0a0a0a 60%, #064e3b)',
          color: '#f5f5f5',
        }}
      >
        <div style={{ fontSize: 80 }}>{profile.name}</div>
        <div style={{ fontSize: 40, marginTop: 16, color: '#10b981' }}>{profile.role}</div>
        <div style={{ fontSize: 30, marginTop: 48, color: '#a3a3a3' }}>AWS · Terraform · Ansible · Docker · Python</div>
      </div>
    ),
    size,
  );
}
