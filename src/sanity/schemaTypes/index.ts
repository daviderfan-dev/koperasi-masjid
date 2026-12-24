import { type SchemaTypeDefinition } from 'sanity';
import { memberRegistration } from './memberRegistration';
import { aboutSection } from './aboutSection';
import { activitiesSection } from './activitiesSection';
import { heroSection } from './heroSection';


export const schema: { types: SchemaTypeDefinition[] } = {
  types: [memberRegistration, aboutSection, activitiesSection, heroSection],
};