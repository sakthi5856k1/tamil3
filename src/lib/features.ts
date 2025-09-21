import {
  Users, FileText, ShoppingCart, Landmark, UserCog, Map, ClipboardCheck, Headset, Trophy,
  LayoutDashboard, Award, Palette, Waypoints, MessageCircle, Rocket
} from 'lucide-react';
import React from 'react';
import type { ReactElement } from 'react';

export interface Feature {
  icon: ReactElement;
  title: string;
  description: string;
}

const iconProps = { className: "w-8 h-8 text-primary" };

export const features: Feature[] = [
  {
    icon: React.createElement(Users, iconProps),
    title: 'Division',
    description: 'Join a division that suits your interests. From Convoy Control to Media Team, we got it all.',
  },
  {
    icon: React.createElement(FileText, iconProps),
    title: 'Contracts',
    description: 'Run jobs with our custom job logger and earn money inside our economy system.',
  },
  {
    icon: React.createElement(ShoppingCart, iconProps),
    title: 'Marketplace',
    description: 'Earn and spend money with other drivers in our community marketplace.',
  },
  {
    icon: React.createElement(Landmark, iconProps),
    title: 'Economy',
    description: 'Use our advanced job logging system and take part in the realistic economy.',
  },
  {
    icon: React.createElement(UserCog, iconProps),
    title: 'Manage HQ',
    description: 'Customize your profile, check logs, and keep track of your progress easily.',
  },
  {
    icon: React.createElement(Map, iconProps),
    title: 'Tour System',
    description: 'Enjoy the fun with our tour events and participate in various challenges.',
  },
  {
    icon: React.createElement(ClipboardCheck, iconProps),
    title: 'Examination System',
    description: 'Test and improve your driving skills with comprehensive examinations and practical assessments.',
  },
  {
    icon: React.createElement(Headset, iconProps),
    title: 'Dedicated Staff',
    description: 'Receive outstanding support and guidance from our experienced and friendly team.',
  },
  {
    icon: React.createElement(Trophy, iconProps),
    title: 'Ranking System',
    description: 'Rise through the leaderboards and earn recognition in our competitive ranking system.',
  },
  {
    icon: React.createElement(LayoutDashboard, iconProps),
    title: 'Drivershub',
    description: 'Access all essential tools, resources, and updates in one seamless, centralized hub.',
  },
  {
    icon: React.createElement(Award, iconProps),
    title: 'Ranks',
    description: 'Achieve prestigious ranks and badges by demonstrating dedication and exceptional performance.',
  },
  {
    icon: React.createElement(Palette, iconProps),
    title: 'Custom UI, Cargo & Skins',
    description: 'Express yourself by personalizing your interface, cargo, and vehicle skins with endless options.',
  },
  {
    icon: React.createElement(Waypoints, iconProps),
    title: 'Live Map',
    description: 'Track your location and progress in real time with our interactive live map feature.',
  },
  {
    icon: React.createElement(MessageCircle, iconProps),
    title: 'Discord Community',
    description: 'Connect with fellow drivers, share experiences, and participate in events within our thriving Discord community.',
  },
  {
    icon: React.createElement(Rocket, iconProps),
    title: 'Celestial Milestone Tracker',
    description: 'Our drivers and pilots have journeyed incredible distances, pushing boundaries and breaking limits.',
  },
];
