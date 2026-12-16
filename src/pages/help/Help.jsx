import React from "react";
import { FiSearch } from "react-icons/fi";
import { FaUser } from "react-icons/fa6";
import Button from "../../components/ui/Button.jsx";
import Input from "../../components/ui/Input.jsx";
import Tag from "../../components/ui/Tag.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Section from "../../components/ui/Section.jsx";
import Avatar from "../../components/ui/Avatar.jsx";
import { confirmModal } from "../../components/helpers/confirmModal.js";
import {
  formattedDate,
  monthFormattedDate,
  formatMoney,
  formatNum,
} from "./helper";

const codeClass =
  "mt-4 overflow-x-auto rounded-xl bg-[#14142B] p-4 text-[13px] text-[#E6E8F0]";

const sampleDate = "2026-12-05T10:15:00Z";

const Help = () => {
  const helpers = [
    { name: "formattedDate", call: `formattedDate("${sampleDate}")`, value: formattedDate(sampleDate) },
    { name: "monthFormattedDate", call: `monthFormattedDate("${sampleDate}")`, value: monthFormattedDate(sampleDate) },
    { name: "formatMoney", call: "formatMoney(4820000)", value: formatMoney(4820000) },
    { name: "formatMoney", call: "formatMoney(723000)", value: formatMoney(723000) },
    { name: "formatMoney", call: "formatMoney(999)", value: formatMoney(999) },
    { name: "formatNum", call: "formatNum(25412)", value: formatNum(25412) },
  ];

  return (
    <div className="w-full">
      <Section title="Browse" linkLabel="Browse all" linkTo="/browse">
        <div>This is inside section</div>

        <pre className={codeClass}>
          {`<Section title="Browse" linkLabel="Browse all" linkTo="/browse">
  ...content
</Section>`}
        </pre>
      </Section>

      <Section title="Buttons">
        <div className="flex flex-wrap items-center gap-3">
          <Button btnType="primary">Primary</Button>
          <Button btnType="accent">Accent</Button>
          <Button btnType="secondary">Secondary</Button>
          <Button btnType="approve">Approve</Button>
          <Button btnType="reject">Reject</Button>
          <Button btnType="ghost">Ghost</Button>
          <Button btnType="primary" disabled>
            Disabled
          </Button>
        </div>

        <pre className={codeClass}>
          {`<Button btnType="primary">Primary</Button>
<Button btnType="accent">Accent</Button>
<Button btnType="secondary">Secondary</Button>
<Button btnType="approve">Approve</Button>
<Button btnType="reject">Reject</Button>
<Button btnType="ghost">Ghost</Button>
<Button btnType="primary" disabled>Disabled</Button>`}
        </pre>
      </Section>

      <Section title="Inputs">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input id="demo-email" label="Email" placeholder="you@example.com" />
          <Input
            id="demo-name"
            label="Full name"
            placeholder="Aarav Sharma"
            icon={<FaUser size={18} />}
            iconPlacement="right"
          />
          <Input
            id="demo-search"
            label="Search"
            placeholder="Search courses..."
            icon={<FiSearch size={18} />}
            iconPlacement="left"
          />
          <Input
            id="demo-disabled"
            label="Disabled"
            placeholder="Can't edit this"
            disabled
          />
        </div>

        <pre className={codeClass}>
          {`<Input id="email" label="Email" placeholder="you@example.com" />

{/* icon on the right */}
<Input label="Full name" icon={<FaUser size={18} />} iconPlacement="right" />

{/* icon on the left (default) */}
<Input label="Search" icon={<FiSearch size={18} />} iconPlacement="left" />

<Input label="Disabled" disabled />`}
        </pre>
      </Section>

      <Section title="Tags">
        <div className="flex flex-wrap items-center gap-3">
          <Tag>Chip</Tag>
          <Tag tagType="selected">Selected chip</Tag>
        </div>

        <pre className={codeClass}>
          {`<Tag>Chip</Tag>
<Tag tagType="selected">Selected chip</Tag>`}
        </pre>
      </Section>

      <Section title="Badges">
        <div className="flex flex-wrap items-center gap-3">
          <Badge badgeType="published">Published</Badge>
          <Badge badgeType="review">In review</Badge>
          <Badge badgeType="pending">Pending</Badge>
          <Badge badgeType="rejected">Rejected</Badge>
          <Badge badgeType="featured">Featured</Badge>
          <Badge badgeType="draft">Draft</Badge>
        </div>

        <pre className={codeClass}>
          {`<Badge badgeType="published">Published</Badge>
<Badge badgeType="review">In review</Badge>
<Badge badgeType="pending">Pending</Badge>
<Badge badgeType="rejected">Rejected</Badge>
<Badge badgeType="featured">Featured</Badge>
<Badge badgeType="draft">Draft</Badge>`}
        </pre>
      </Section>

      <Section title="Avatar" linkLabel="Browse All" linkTo="/browse">
        <div className="flex flex-wrap items-center gap-3">
          <div className="h-8 w-8">
            <Avatar name="Jhon Doe" />
          </div>
          <div className="h-12 w-12">
            <Avatar name="Sita Gurung" />
          </div>
          <div className="h-16 w-16">
            <Avatar name="Rohan Thapa" />
          </div>
        </div>

        <pre className={codeClass}>
          {`{/* the parent div decides the size */}
<div className="h-8 w-8">
  <Avatar name="Jhon Doe" />
</div>

<div className="h-16 w-16">
  <Avatar name="Rohan Thapa" />
</div>`}
        </pre>
      </Section>
      <Section
        title="Confirm Modal"
        subtitle="Ask before running an action. Positive uses the primary button, negative uses the danger button."
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button
            btnType="approve"
            onClick={() =>
              confirmModal.positive(
                "Activate course?",
                "Learners will be able to enroll.",
                () => {},
              )
            }
          >
            Positive
          </Button>
          <Button
            btnType="reject"
            onClick={() =>
              confirmModal.negative(
                "Delete course?",
                "This cannot be undone.",
                () => {},
              )
            }
          >
            Negative
          </Button>
        </div>

        <pre className={codeClass}>
          {`import { confirmModal } from "../../components/helpers/confirmModal";

// primary button — use for normal / positive actions
confirmModal.positive(
  "Activate course?",
  "Learners will be able to enroll.",
  () => activateCourse(id), // runs only if the user confirms
);

// danger button — use for destructive actions
confirmModal.negative(
  "Delete course?",
  "This cannot be undone.",
  () => deleteCourse(id),
);

// returns true (confirmed) or false (cancelled)
const ok = await confirmModal.negative("Delete course?", "Cannot be undone.", deleteCourse);

// pick the tone from state
const removing = course.is_featured;
const ask = removing ? confirmModal.negative : confirmModal.positive;

ask(
  \`\${removing ? "Unfeature" : "Feature"} course?\`,
  \`\${course.title} will \${removing ? "be unfeatured" : "be featured"}.\`,
  () => toggleFeatured.mutate({ id: course.id, is_featured: !removing }),
);`}
        </pre>
      </Section>

      <Section
        title="Helpers"
        subtitle="Formatting helpers used across the dashboard pages."
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {helpers.map(({ name, call, value }) => (
            <div key={call} className="card flex items-center justify-between gap-4">
              <div>
                <p className="text-[14px] font-semibold">{name}</p>
                <p className="text-[12px] text-gray-500">{call}</p>
              </div>
              <p className="text-[14px] font-semibold text-primary">{value}</p>
            </div>
          ))}
        </div>

        <pre className={codeClass}>
          {`import {
  formattedDate,
  monthFormattedDate,
  formatMoney,
  formatNum,
} from "../help/helper";

{/* "5 days ago", "3 hours ago" — relative, with suffix */}
{formattedDate(post.created_at)}

{/* "Dec 5" — short month + day */}
{monthFormattedDate(order.created_at)}

{/* "Rs. 4.82M", "Rs. 723K", "Rs. 999" — compact */}
{formatMoney(adminOverview.revenue.total_platform_revenue)}

{/* "25,412" — en-IN grouping */}
{formatNum(adminOverview.users.total_users)}`}
        </pre>
      </Section>
    </div>
  );
};

export default Help;
