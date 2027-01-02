export interface LeaveCardFixture {
  id: string
  title: string
  value: string
  progressLabel: string
  progressPercent: number
}

export interface RequestCategoryFixture {
  label: string
  count: number
}

export interface DashboardTabFixture {
  id: string
  label: string
}

export const dashboardFixture: {
  tabs: DashboardTabFixture[]
  leaveCards: LeaveCardFixture[]
  requestCategories: RequestCategoryFixture[]
} = {
  tabs: [{ id: 'my-requests', label: 'My requests' }],
  leaveCards: [
    {
      id: 'regular',
      title: 'Regular vacation',
      value: '32.1d',
      progressLabel: 'Regular vacation balance',
      progressPercent: 70,
    },
    {
      id: 'overtime',
      title: 'Overtime vacation',
      value: '0h',
      progressLabel: 'Overtime vacation balance',
      progressPercent: 0,
    },
    {
      id: 'sick',
      title: 'Sick leave',
      value: '3d of 6d',
      progressLabel: 'Sick leave usage',
      progressPercent: 50,
    },
  ],
  requestCategories: [
    { label: 'Regular vacation', count: 1 },
    { label: 'Overtime vacation', count: 0 },
    { label: 'Sick leave', count: 3 },
  ],
}
