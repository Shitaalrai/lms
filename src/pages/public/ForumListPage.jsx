import React from 'react'

const ForumListPage = () => {
  const forumQuestions = [
  {
    id: "a1f0c2d4-1b3e-4c5a-9d11-0a1b2c3d4e01",
    title: "How do I fetch data in Next.js 15 app router?",
    author: {
      id: "b7e1a9c0-2d4f-4a6b-8c10-1f2e3d4c5b01",
      username: "kiran.basnet",
      name: "Kiran Basnet",
      avatar: "",
    },
    tags: [
      { id: "c1d2e3f4-0001-4a00-9a00-000000000001", name: "Next.js", slug: "nextjs", description: "React framework for production apps", questions_count: 42 },
      { id: "c1d2e3f4-0002-4a00-9a00-000000000002", name: "React", slug: "react", description: "UI library for building interfaces", questions_count: 118 },
    ],
    answers_count: 12,
    upvotes_count: 34,
    is_upvoted_by_me: true,
    created_at: "2026-12-07T07:55:33.021Z",
    updated_at: "2026-12-07T09:12:10.400Z",
  },
  {
    id: "a1f0c2d4-1b3e-4c5a-9d11-0a1b2c3d4e02",
    title: "Best way to prepare for IELTS speaking in 4 weeks?",
    author: {
      id: "b7e1a9c0-2d4f-4a6b-8c10-1f2e3d4c5b02",
      username: "pooja.khadka",
      name: "Pooja Khadka",
      avatar: "",
    },
    tags: [
      { id: "c1d2e3f4-0003-4a00-9a00-000000000003", name: "IELTS", slug: "ielts", description: "English proficiency test preparation", questions_count: 27 },
      { id: "c1d2e3f4-0004-4a00-9a00-000000000004", name: "Speaking", slug: "speaking", description: "Spoken language practice", questions_count: 9 },
    ],
    answers_count: 7,
    upvotes_count: 18,
    is_upvoted_by_me: false,
    created_at: "2026-12-07T04:20:11.000Z",
    updated_at: "2026-12-07T05:02:45.000Z",
  },
  {
    id: "a1f0c2d4-1b3e-4c5a-9d11-0a1b2c3d4e03",
    title: "Difference between INNER JOIN and LEFT JOIN with example?",
    author: {
      id: "b7e1a9c0-2d4f-4a6b-8c10-1f2e3d4c5b03",
      username: "roshan.maharjan",
      name: "Roshan Maharjan",
      avatar: "",
    },
    tags: [
      { id: "c1d2e3f4-0005-4a00-9a00-000000000005", name: "SQL", slug: "sql", description: "Querying relational databases", questions_count: 56 },
    ],
    answers_count: 23,
    upvotes_count: 41,
    is_upvoted_by_me: true,
    created_at: "2026-12-06T10:45:00.000Z",
    updated_at: "2026-12-06T18:30:00.000Z",
  },
  {
    id: "a1f0c2d4-1b3e-4c5a-9d11-0a1b2c3d4e04",
    title: "Figma auto-layout not resizing children correctly",
    author: {
      id: "b7e1a9c0-2d4f-4a6b-8c10-1f2e3d4c5b04",
      username: "nisha.tamang",
      name: "Nisha Tamang",
      avatar: "",
    },
    tags: [
      { id: "c1d2e3f4-0006-4a00-9a00-000000000006", name: "Figma", slug: "figma", description: "Collaborative interface design tool", questions_count: 31 },
      { id: "c1d2e3f4-0007-4a00-9a00-000000000007", name: "UI Design", slug: "ui-design", description: "User interface design principles", questions_count: 48 },
    ],
    answers_count: 4,
    upvotes_count: 9,
    is_upvoted_by_me: false,
    created_at: "2026-12-06T06:10:22.000Z",
    updated_at: "2026-12-06T06:10:22.000Z",
  },
  {
    id: "a1f0c2d4-1b3e-4c5a-9d11-0a1b2c3d4e05",
    title: "Is Flutter or React Native better for a first job in Kathmandu?",
    author: {
      id: "b7e1a9c0-2d4f-4a6b-8c10-1f2e3d4c5b05",
      username: "sagar.poudel",
      name: "Sagar Poudel",
      avatar: "",
    },
    tags: [
      { id: "c1d2e3f4-0008-4a00-9a00-000000000008", name: "Flutter", slug: "flutter", description: "Cross-platform mobile apps with Dart", questions_count: 22 },
      { id: "c1d2e3f4-0009-4a00-9a00-000000000009", name: "Career", slug: "career", description: "Jobs, interviews and growth", questions_count: 64 },
    ],
    answers_count: 31,
    upvotes_count: 67,
    is_upvoted_by_me: true,
    created_at: "2026-12-05T13:05:40.000Z",
    updated_at: "2026-12-06T08:15:00.000Z",
  },
]
  return (
    <div>ForumListPage</div>
  )
}

export default ForumListPage
