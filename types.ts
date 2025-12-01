import React from 'react';

export interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export interface GuestRSVP {
  name: string;
  attendance: 'yes' | 'no' | 'maybe';
  guests: number;
  message: string;
}

export interface GalleryImage {
  id: number;
  url: string;
  alt: string;
}

export interface BankAccount {
  bankName: string;
  accountNumber: string;
  accountName: string;
}