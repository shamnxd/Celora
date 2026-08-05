import { Customer, SavedFilter } from "../types/customer";

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: "cust-1",
    name: "Alex Rivera",
    email: "alex.rivera@acme.corp",
    phone: "+1 (555) 234-5678",
    company: "Acme Corp",
    status: "active",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    lastContact: "2026-08-01",
    notes: [
      { id: "note-1", text: "Discussed Q3 enterprise plan upgrade.", createdAt: "2026-08-01T10:30:00Z" },
      { id: "note-2", text: "Sent custom pricing quote.", createdAt: "2026-07-28T14:15:00Z" }
    ],
    createdAt: "2026-01-15",
    order: 1,
  },
  {
    id: "cust-2",
    name: "Sarah Chen",
    email: "sarah.chen@techflow.io",
    phone: "+1 (555) 876-5432",
    company: "TechFlow",
    status: "active",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    lastContact: "2026-08-03",
    notes: [
      { id: "note-3", text: "Onboarded engineering team of 15 members.", createdAt: "2026-08-03T09:00:00Z" }
    ],
    createdAt: "2026-02-10",
    order: 2,
  },
  {
    id: "cust-3",
    name: "Marcus Vance",
    email: "marcus@linear.app",
    phone: "+1 (555) 345-6789",
    company: "Linear",
    status: "lead",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    lastContact: "2026-07-25",
    notes: [
      { id: "note-4", text: "Requested product demo for design team.", createdAt: "2026-07-25T16:20:00Z" }
    ],
    createdAt: "2026-03-05",
    order: 3,
  },
  {
    id: "cust-4",
    name: "Elena Rostova",
    email: "elena.r@stripe.com",
    phone: "+1 (555) 456-7890",
    company: "Stripe",
    status: "active",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    lastContact: "2026-08-04",
    notes: [
      { id: "note-5", text: "Confirmed renewal contract for 2 years.", createdAt: "2026-08-04T11:45:00Z" }
    ],
    createdAt: "2025-11-20",
    order: 4,
  },
  {
    id: "cust-5",
    name: "David Kim",
    email: "david.kim@notion.so",
    phone: "+1 (555) 987-6543",
    company: "Notion",
    status: "inactive",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    lastContact: "2026-06-12",
    notes: [
      { id: "note-6", text: "Account paused due to restructuring.", createdAt: "2026-06-12T13:10:00Z" }
    ],
    createdAt: "2025-08-14",
    order: 5,
  },
  {
    id: "cust-6",
    name: "Jessica Taylor",
    email: "j.taylor@figma.com",
    phone: "+1 (555) 654-3210",
    company: "Figma",
    status: "active",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    lastContact: "2026-08-02",
    notes: [
      { id: "note-7", text: "Inquired about API webhook integrations.", createdAt: "2026-08-02T15:00:00Z" }
    ],
    createdAt: "2026-04-01",
    order: 6,
  },
  {
    id: "cust-7",
    name: "Robert Fox",
    email: "robert.fox@vercel.com",
    phone: "+1 (555) 123-9876",
    company: "Vercel",
    status: "lead",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80",
    lastContact: "2026-07-30",
    notes: [],
    createdAt: "2026-05-18",
    order: 7,
  },
  {
    id: "cust-8",
    name: "Amanda Patel",
    email: "amanda.p@acme.corp",
    phone: "+1 (555) 321-7654",
    company: "Acme Corp",
    status: "active",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    lastContact: "2026-07-29",
    notes: [
      { id: "note-8", text: "Added 5 additional user licenses.", createdAt: "2026-07-29T10:00:00Z" }
    ],
    createdAt: "2026-03-22",
    order: 8,
  },
  {
    id: "cust-9",
    name: "James Wilson",
    email: "jwilson@techflow.io",
    phone: "+1 (555) 789-0123",
    company: "TechFlow",
    status: "inactive",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
    lastContact: "2026-05-04",
    notes: [],
    createdAt: "2025-10-10",
    order: 9,
  },
  {
    id: "cust-10",
    name: "Sophia Martinez",
    email: "smartinez@stripe.com",
    phone: "+1 (555) 890-1234",
    company: "Stripe",
    status: "lead",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    lastContact: "2026-08-01",
    notes: [
      { id: "note-9", text: "Scheduled follow-up discovery call for next Tuesday.", createdAt: "2026-08-01T17:00:00Z" }
    ],
    createdAt: "2026-07-11",
    order: 10,
  }
];

export const INITIAL_SAVED_FILTERS: SavedFilter[] = [
  {
    id: "sf-1",
    name: "Active Customers",
    criteria: {
      search: "",
      statuses: ["active"],
      companies: [],
      dateFrom: "",
      dateTo: "",
      phone: "",
      email: "",
    },
    order: 1,
  },
  {
    id: "sf-2",
    name: "Recent Leads",
    criteria: {
      search: "",
      statuses: ["lead"],
      companies: [],
      dateFrom: "",
      dateTo: "",
      phone: "",
      email: "",
    },
    order: 2,
  },
];
