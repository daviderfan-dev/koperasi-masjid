import { type SchemaTypeDefinition } from 'sanity';
import { memberRegistration } from './memberRegistration';
import { aboutSection } from './aboutSection';
import { activitiesSection } from './activitiesSection';
import { heroSection } from './heroSection';
import { siteSettings } from './siteSettings';

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    siteSettings,
    memberRegistration,
    aboutSection,
    activitiesSection,
    heroSection,
  ],
};