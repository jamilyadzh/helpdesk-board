import { NextResponse } from 'next/server';

// API route: GET /api/tickets
export async function GET() {
  const tickets = [
    {
      id: 't-1001',
      title: 'Cannot connect to VPN',
      description: 'User reports intermittent VPN connectivity errors.',
      priority: 'High',
      status: 'Open',
      assignee: 'Unassigned',
      updatedAt: '2025-10-31T14:05:00Z'
    },
    {
      id: 't-1002',
      title: 'Email not syncing',
      description: 'Mobile email client not syncing corporate email.',
      priority: 'Medium',
      status: 'In Progress',
      assignee: 'J. Ortiz',
      updatedAt: '2025-10-30T09:15:00Z'
    },
    {
      id: 't-1003',
      title: 'Blue screen after update',
      description: 'Laptop blue-screening after Windows update.',
      priority: 'Critical',
      status: 'Open',
      assignee: 'Unassigned',
      updatedAt: '2025-11-01T08:45:00Z'
    },
    {
      id: 't-1004',
      title: 'Password reset request',
      description: 'User cannot login, password reset token not working.',
      priority: 'Low',
      status: 'Resolved',
      assignee: 'M. Patel',
      updatedAt: '2025-10-25T16:30:00Z'
    },
    {
      id: 't-1005',
      title: 'Printer offline',
      description: 'Network printer shows offline for multiple users.',
      priority: 'Medium',
      status: 'On Hold',
      assignee: 'L. Nguyen',
      updatedAt: '2025-10-28T11:20:00Z'
    },
    {
      id: 't-1006',
      title: 'Software license expired',
      description: 'Design tool license expired for user account.',
      priority: 'High',
      status: 'In Progress',
      assignee: 'A. Gomez',
      updatedAt: '2025-10-27T13:05:00Z'
    },
    {
      id: 't-1007',
      title: 'Slow network performance',
      description: 'Intermittent slow speeds in office floor 3.',
      priority: 'High',
      status: 'Open',
      assignee: 'Unassigned',
      updatedAt: '2025-11-02T10:00:00Z'
    },
    {
      id: 't-1008',
      title: 'Access denied to shared drive',
      description: 'Employee cannot access shared resources after role change.',
      priority: 'Critical',
      status: 'In Progress',
      assignee: 'R. Smith',
      updatedAt: '2025-11-03T09:40:00Z'
    },
    {
      id: 't-1009',
      title: 'Keyboard replacement',
      description: 'Keys broken on laptop keyboard — replacement requested.',
      priority: 'Low',
      status: 'Resolved',
      assignee: 'Warehouse',
      updatedAt: '2025-10-20T12:10:00Z'
    },
    {
      id: 't-1010',
      title: 'VPN split tunnel request',
      description: 'Request to configure split tunnel for remote user.',
      priority: 'Medium',
      status: 'Open',
      assignee: 'Unassigned',
      updatedAt: '2025-11-04T15:50:00Z'
    },
    {
      id: 't-1011',
      title: 'Two-factor auth not working',
      description: 'Auth app codes rejected on sign in.',
      priority: 'Critical',
      status: 'On Hold',
      assignee: 'Security Team',
      updatedAt: '2025-11-05T07:30:00Z'
    },
    {
      id: 't-1012',
      title: 'Broken monitor',
      description: 'Monitor has vertical lines; user requests replacement.',
      priority: 'Medium',
      status: 'In Progress',
      assignee: 'Facilities',
      updatedAt: '2025-11-01T17:25:00Z'
    },
    {
      id: 't-1013',
      title: 'Calendar invites not sending',
      description: 'Meeting invites not being delivered to external guests.',
      priority: 'High',
      status: 'Open',
      assignee: 'Unassigned',
      updatedAt: '2025-11-06T08:10:00Z'
    },
    {
      id: 't-1014',
      title: 'Account provisioning delay',
      description: 'New hire account still pending after 48 hours.',
      priority: 'High',
      status: 'In Progress',
      assignee: 'IT Ops',
      updatedAt: '2025-11-07T09:00:00Z'
    }
  ];

  return NextResponse.json(tickets);
}
