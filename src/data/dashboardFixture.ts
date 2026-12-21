export interface LeaveCardFixture {
  id: string
  title: string
  value: string
  progressLabel: string
}

export interface RequestCategoryFixture {
  label: string
  count: number
}

export const dashboardFixture: {
  leaveCards: LeaveCardFixture[]
  requestCategories: RequestCategoryFixture[]
} = {
  leaveCards: [
    { id: 'regular', title: 'Regular vacation', value: '32.1d', progressLabel: 'Regular vacation balance' },
    { id: 'overtime', title: 'Overtime vacation', value: '0h', progressLabel: 'Overtime vacation balance' },
    { id: 'sick', title: 'Sick leave', value: '3d of 6d', progressLabel: 'Sick leave usage' },
  ],
  requestCategories: [
    { label: 'All requests', count: 10 },
    { label: 'Regular vacation', count: 1 },
    { label: 'Sick leave', count: 3 },
  ],
}
