'use client';
import React from 'react';
import { Navbar as HeroNavbar, NavbarBrand, NavbarContent } from '@heroui/react';

export default function Navbar() {
  return (
    <HeroNavbar isBordered>
      <NavbarBrand>
        <h3 className="font-bold text-lg">Collaborative Note App</h3>
      </NavbarBrand>
      <NavbarContent justify="end">
        <span className="text-default-500 text-sm">
          Built with Next.js + HeroUI
        </span>
      </NavbarContent>
    </HeroNavbar>
  );
}
