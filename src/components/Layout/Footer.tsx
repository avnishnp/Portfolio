"use client"

import React from 'react';
import { profile } from '@/data/profile';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-edge py-8">
      <div className="container-custom flex flex-col items-center justify-between gap-4 font-mono text-xs text-subtle md:flex-row">
        <p>
          © {currentYear} {profile.name} · Built with Next.js
        </p>
        <div className="flex items-center gap-4">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-signal transition-colors">LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-signal transition-colors">GitHub</a>
          <a href={`mailto:${profile.email}`} className="hover:text-signal transition-colors">Email</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
