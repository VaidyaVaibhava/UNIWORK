import React from 'react';
import { initials } from '../../utils/helpers';

interface Props { name: string; size?: 'sm' | 'md' | 'lg'; color?: string; }
const colors = ['#1a73e8','#1e8e3e','#7c4dff','#f29900','#d93025','#0097a7'];
const colorFor = (name: string) => colors[name.charCodeAt(0) % colors.length];

export const Avatar: React.FC<Props> = ({ name, size = 'md', color }) => (
  <div className={`avatar ${size === 'sm' ? 'sm' : size === 'lg' ? 'lg' : ''}`}
    style={{ background: color ?? colorFor(name) }}>
    {initials(name)}
  </div>
);
