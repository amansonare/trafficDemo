/**
 * Utility functions for generating dynamic, isolated test data.
 * Prevents key conflicts and ensures test atomic isolation.
 */

export interface DynamicProjectData {
  jobNumber: string;
  projectName: string;
  clientName: string;
  contractorName: string;
  location: string;
  contractAmount: number;
}

export function generateJobNumber(prefix: string = 'TEST-JOB'): string {
  const timestamp = new Date().toISOString().replace(/[-:T.Z]/g, '').slice(0, 12);
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${timestamp}-${randomSuffix}`;
}

export function generateProjectName(prefix: string = 'Test Project'): string {
  const randomSuffix = Math.floor(100 + Math.random() * 900);
  return `${prefix} ${randomSuffix}`;
}

export function generateProjectData(): DynamicProjectData {
  const jobNumber = generateJobNumber();
  return {
    jobNumber,
    projectName: generateProjectName('Pavement Striping Hwy'),
    clientName: 'Absolute Concrete Inc',
    contractorName: 'Advanced Traffic Control',
    location: 'Interstate 95 Mile Marker 42-55',
    contractAmount: 150000,
  };
}

export function generateStaRangeData(startSta: number = 10, endSta: number = 25, cycleFactor: number = 1.0) {
  const linearFeet = (endSta - startSta) * 100 * cycleFactor;
  return {
    beginSta: `${startSta}+00`,
    endSta: `${endSta}+00`,
    cycleFactor: cycleFactor.toString(),
    calculatedLf: linearFeet,
  };
}
