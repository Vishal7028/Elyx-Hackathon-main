// Simple storage interface for health data (not used in this client-side app)
// All data is loaded directly from the attached JSON file

export interface IStorage {
  // Placeholder interface - not used since we're loading data client-side
}

export class MemStorage implements IStorage {
  constructor() {
    // No storage needed - all data comes from attached JSON
  }
}

export const storage = new MemStorage();
