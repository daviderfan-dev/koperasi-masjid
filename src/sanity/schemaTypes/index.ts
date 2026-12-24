import { type SchemaTypeDefinition } from 'sanity'
import { memberRegistration } from './memberRegistration';

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [memberRegistration],
};

