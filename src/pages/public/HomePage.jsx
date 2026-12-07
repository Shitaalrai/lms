import React from 'react'
import { FiSearch } from 'react-icons/fi'
import Button from '../../components/ui/Button.jsx'
import Input from '../../components/ui/Input.jsx'
import Tag from '../../components/ui/Tag.jsx'
import Badge from '../../components/ui/Badge.jsx'
import Section from '../../components/ui/Section.jsx'
import Avatar from '../../components/ui/Avatar.jsx'
import { FaUser } from 'react-icons/fa6'



const HomePage = () => {
  return (
    <div className="w-full">
      {/* <Section
        title="Browse top categories"
        linkLabel="All categories"
        linkTo="/courses"
      >
      kmnjhbvhjhb
      </Section> */}
      <Section title={"Browse"} linkLabel='Browse all' linkTo='/browse'>
        <div>
          This is inside section
        </div>
      </Section>


      <Section title="Buttons">
        <div className="flex flex-wrap items-center gap-3 ">
          <Button btnType="primary">Primary</Button>
          <Button btnType="accent">Accent</Button>
          <Button btnType="secondary">Secondary</Button>
          <Button btnType="approve">Approve</Button>
          <Button btnType="reject">Reject</Button>
          <Button btnType="ghost">Ghost</Button>
          <Button btnType="primary" disabled>Disabled</Button>
        </div>
      </Section>

      <Section title="Inputs">
        <div className="grid gap-4 sm:grid-cols-2 ">
          <Input id="demo-email" label="Email" placeholder="you@example.com" />
          <Input id="demo-name" label="Full name" placeholder="Aarav Sharma" icon={<FaUser size={18} />}
            iconPlacement='right' />
          <Input
            id="demo-search"
            placeholder="Search courses..."
            label="Search"
            icon={<FiSearch size={18} />}
            iconPlacement='left'
          />
          <Input
            id="demo-disabled"
            label="Disabled"
            placeholder="Can't edit this"

            disabled
          />
        </div>
      </Section>

      <Section title="Tags">
        <div className="flex flex-wrap items-center gap-3 ">
          <Tag>Chip</Tag>
          <Tag tagType="selected">Selected chip</Tag>
        </div>
      </Section>

      <Section title="Badges">
        <div className="flex flex-wrap items-center gap-3 ">
          <Badge badgeType="published">Published</Badge>
          <Badge badgeType="review">In review</Badge>
          <Badge badgeType="pending">Pending</Badge>
          <Badge badgeType="rejected">Rejected</Badge>
          <Badge badgeType="featured">Featured</Badge>
          <Badge badgeType="draft">Draft</Badge>
        </div>
      </Section>
      <Section title="Avatar" linkLabel={"Browse All"} linkTo='/browse'>
        <div className="flex flex-wrap items-center gap-3 ">
          <div className='h-8 w-8'>
            <Avatar name={"Jhon Doe"} />
          </div>
        </div>
      </Section>
    </div>
  )
}

export default HomePage
