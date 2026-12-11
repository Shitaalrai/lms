import React from 'react'
import DashboardSectionHeader from '../../components/ui/DashboardSectionHeader'

const TrainerClassesPage = () => {
  const onlineClasses = [
  {
    id: "oc-001",
    title: "Live Q&A: Next.js routing",
    description: "Bring your routing questions. We will cover the app router and layouts.",
    platform: "google_meet",
    meeting_url: "https://meet.google.com/abc-defg-hij",
    start_at: "2026-12-12T13:15:00Z",
    end_at: "2026-12-12T14:15:00Z",
    status: "scheduled",
    created_at: "2026-12-05T08:00:00Z",
    updated_at: "2026-12-05T08:00:00Z",
  },
  {
    id: "oc-002",
    title: "Project review workshop",
    description: "Share your project and get feedback live.",
    platform: "zoom",
    meeting_url: "https://zoom.us/j/123456789",
    start_at: "2026-12-19T12:45:00Z",
    end_at: "2026-12-19T14:15:00Z",
    status: "scheduled",
    created_at: "2026-12-06T09:30:00Z",
    updated_at: "2026-12-06T09:30:00Z",
  },
  {
    id: "oc-003",
    title: "Intro to React (kick-off)",
    description: "",
    platform: "google_meet",
    meeting_url: "https://meet.google.com/xyz-uvwx-rst",
    start_at: "2026-11-28T13:15:00Z",
    end_at: "2026-11-28T14:15:00Z",
    status: "scheduled",
    created_at: "2026-11-20T07:10:00Z",
    updated_at: "2026-11-20T07:10:00Z",
  },
  {
    id: "oc-004",
    title: "Figma auto-layout deep dive",
    description: "Cancelled because the trainer is unavailable.",
    platform: "other",
    meeting_url: "https://teams.microsoft.com/l/meetup-join/abc",
    start_at: "2026-12-15T11:00:00Z",
    end_at: "2026-12-15T12:00:00Z",
    status: "cancelled",
    created_at: "2026-12-01T10:00:00Z",
    updated_at: "2026-12-07T06:00:00Z",
  },
];
// GET /api/courses/{course_id}/online-classes/
  return (
    <>
      <DashboardSectionHeader
        title="Online Classes"
        subtitle="Schedule and track your live sessions."
      />
    </>
  )
}

export default TrainerClassesPage
