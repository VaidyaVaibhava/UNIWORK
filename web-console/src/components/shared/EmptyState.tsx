import React from 'react';
interface Props { icon?: string; title: string; sub?: string; action?: React.ReactNode; }
export const EmptyState: React.FC<Props> = ({ icon = 'inbox', title, sub, action }) => (
  <div className="empty-state">
    <span className="material-icons-round">{icon}</span>
    <strong style={{ fontSize: 16 }}>{title}</strong>
    {sub && <p>{sub}</p>}
    {action}
  </div>
);
