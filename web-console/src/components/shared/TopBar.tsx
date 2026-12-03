import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store/appStore';

interface Props { title: string; back?: boolean; }

export const TopBar: React.FC<Props> = ({ title, back }) => {
  const { unreadCount, activeRole } = useAppStore();
  const navigate = useNavigate();
  return (
    <header className="top-bar">
      {back && (
        <button className="icon-btn" onClick={() => navigate(-1)}>
          <span className="material-icons-round">arrow_back</span>
        </button>
      )}
      <h1 className="top-bar-title">{title}</h1>
      <div className="top-bar-actions">
        <div className="icon-btn" onClick={() => navigate(`/${activeRole}/notifications`)}>
          <span className="material-icons-round">notifications</span>
          {unreadCount > 0 && <span className="notif-dot" />}
        </div>
      </div>
    </header>
  );
};
