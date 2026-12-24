import { type SchemaTypeDefinition } from 'sanity';
import { siteSettings } from './siteSettings';
import { heroSection } from './heroSection';
import { aboutSection } from './aboutSection';
import { principlesSection } from './principlesSection';
import { membershipSection } from './membershipSection';
import { activitiesSection } from './activitiesSection';
import { footerSection } from './footerSection';
import { memberRegistration } from './memberRegistration';

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    siteSettings,
    heroSection,
    aboutSection,
    principlesSection,
    membershipSection,
    activitiesSection,
    footerSection,
    memberRegistration,
  ],
};