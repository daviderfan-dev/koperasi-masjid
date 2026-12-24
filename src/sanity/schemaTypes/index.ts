import { type SchemaTypeDefinition } from 'sanity';
import { memberRegistration } from './memberRegistration';
import { landingPage } from './landingPage';

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [memberRegistration, landingPage],
};