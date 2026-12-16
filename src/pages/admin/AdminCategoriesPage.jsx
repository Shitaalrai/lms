import React, { useState } from 'react'
import DashboardSectionHeader from '../../components/ui/DashboardSectionHeader'
import Button from '../../components/ui/Button'
import { FiChevronDown, FiChevronLeft, FiChevronRight, FiChevronUp } from 'react-icons/fi'
import { formatNum } from '../help/helper'
import { useQuery } from '@tanstack/react-query'
import { adminCategoryQuery } from '../../lib/mutationQueries/Admin'
import Loader from '../../components/ui/Loader'

 const adminCategoryTree = [
  {
    id: "cat-01",
    parent: null,
    name: "Programming",
    slug: "programming",
    description: "Learn to code",
    is_active: true,
    level: 0,
    is_leaf: false,
    full_path: "Programming",
    children_count: "3",
    course_count: 0,
    children: [
      {
        id: "cat-02",
        parent: "cat-01",
        name: "Web Development",
        slug: "web-development",
        description: "",
        is_active: true,
        level: 1,
        is_leaf: false,
        full_path: "Programming > Web Development",
        children_count: "3",
        course_count: 0,
        children: [
          {
            id: "cat-03",
            parent: "cat-02",
            name: "React",
            slug: "react",
            description: "",
            is_active: true,
            level: 2,
            is_leaf: true,
            full_path: "Programming > Web Development > React",
            children_count: "0",
            course_count: 42,
            children: [],
          },
          {
            id: "cat-04",
            parent: "cat-02",
            name: "Node.js",
            slug: "nodejs",
            description: "",
            is_active: true,
            level: 2,
            is_leaf: true,
            full_path: "Programming > Web Development > Node.js",
            children_count: "0",
            course_count: 28,
            children: [],
          },
          {
            id: "cat-05",
            parent: "cat-02",
            name: "CSS & Tailwind",
            slug: "css-tailwind",
            description: "",
            is_active: false,
            level: 2,
            is_leaf: true,
            full_path: "Programming > Web Development > CSS & Tailwind",
            children_count: "0",
            course_count: 0,
            children: [],
          },
        ],
      },
      {
        id: "cat-06",
        parent: "cat-01",
        name: "Mobile Development",
        slug: "mobile-development",
        description: "",
        is_active: true,
        level: 1,
        is_leaf: false,
        full_path: "Programming > Mobile Development",
        children_count: "2",
        course_count: 0,
        children: [
          {
            id: "cat-07",
            parent: "cat-06",
            name: "Flutter",
            slug: "flutter",
            description: "",
            is_active: true,
            level: 2,
            is_leaf: true,
            full_path: "Programming > Mobile Development > Flutter",
            children_count: "0",
            course_count: 24,
            children: [],
          },
          {
            id: "cat-08",
            parent: "cat-06",
            name: "React Native",
            slug: "react-native",
            description: "",
            is_active: true,
            level: 2,
            is_leaf: true,
            full_path: "Programming > Mobile Development > React Native",
            children_count: "0",
            course_count: 15,
            children: [],
          },
        ],
      },
      {
        id: "cat-09",
        parent: "cat-01",
        name: "Data & AI",
        slug: "data-ai",
        description: "",
        is_active: true,
        level: 1,
        is_leaf: true,
        full_path: "Programming > Data & AI",
        children_count: "0",
        course_count: 15,
        children: [],
      },
    ],
  },
  {
    id: "cat-10",
    parent: null,
    name: "Design",
    slug: "design",
    description: "",
    is_active: true,
    level: 0,
    is_leaf: false,
    full_path: "Design",
    children_count: "2",
    course_count: 0,
    children: [
      {
        id: "cat-11", parent: "cat-10", name: "UI/UX Design", slug: "ui-ux-design", description: "",
        is_active: true, level: 1, is_leaf: true, full_path: "Design > UI/UX Design",
        children_count: "0", course_count: 41, children: [],
      },
      {
        id: "cat-12", parent: "cat-10", name: "Photography", slug: "photography", description: "",
        is_active: true, level: 1, is_leaf: true, full_path: "Design > Photography",
        children_count: "0", course_count: 0, children: [],
      },
    ],
  },
  {
    id: "cat-13", parent: null, name: "Language", slug: "language", description: "",
    is_active: false, level: 0, is_leaf: true, full_path: "Language",
    children_count: "0", course_count: 61, children: [],
  },
];


const Tree = ({ category, depth }) => {
  const [isOpen, setIsOpen] = useState(false)
  const haveChildren = category.children.length > 0


  return (
    <>

      <tr className='border-b border-gray-100 last:border-0 hover:bg-slate-50/60 '>
        <td className=' py-4.5 whitespace-nowrap' style={{ paddingLeft: 10 + depth * 20 }}>
          <div className='flex items-center gap-2'>
            {
              haveChildren ? <button
                type='button'
                onClick={() => setIsOpen(!isOpen)}
                className='flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-lg text-gray-500 hover:bg-slate-100 hover:text-slate-900'
              >
                <FiChevronRight
                  size={16}
                  className={`transition-transform ${isOpen ? 'rotate-90' : ''
                    }`}
                />
              </button> : <span className='size-6' />
            }
            <div className='leading-tight'>
              <p className='font-semibold'>{category.name}</p>
              <p className='text-[12px] text-gray-400'>
                /{category.slug}
              </p>
            </div>
          </div>
        </td>

        <td className='px-5 py-4.5 text-gray-600'>
          {formatNum(Number(category.children_count))}
        </td>

        <td className='px-5 py-4.5 text-gray-600'>
          {formatNum(category.course_count)}
        </td>

        <td className='px-5 py-4.5'>
          <label className='inline-flex cursor-pointer items-center'>
            <input
              type='checkbox'
              defaultChecked={category.is_active}
              className='peer sr-only'
            />
            <span className="relative h-6 w-11 rounded-full bg-gray-200 transition-colors after:absolute after:top-0.5 after:left-0.5 after:size-5 after:rounded-full after:bg-white after:transition-transform after:content-[''] peer-checked:bg-primary peer-checked:after:translate-x-5" />
          </label>
        </td>

        <td className='px-5 py-4.5'>
          <div className='flex items-center justify-end gap-2'>
            <Button btnType='secondary' className='h-8 px-3 text-[12px]'>
              + Sub category
            </Button>
            <Button btnType='secondary' className='h-8 px-3 text-[12px]'>
              Edit
            </Button>
            {
              (category.course_count === 0 && !haveChildren) &&
              <Button btnType='reject' className='h-8 px-3 text-[12px]'>
                Delete
              </Button>
            }
          </div>
        </td>

      </tr>
      {
        isOpen && category.children.map((c) => (
          <Tree id={c.id} category={c} depth={depth + 1} />
        ))
      }
    </>
  )
}

const AdminCategoriesPage = () => {
    const { data, isPending } = useQuery(adminCategoryQuery())
  const adminCategoryTree  = data ?? []

  if (isPending) {
    return <Loader label='' fullPage={true} />
  }
  return (
    <>
      <DashboardSectionHeader
        title="Categories"
        subtitle="Hierarchical categories used across the catalog."
      />

      <div className='card mt-6 overflow-hidden p-0'>
        <div className='w-full overflow-x-auto'>
          <table className='w-full sm:min-w-[920px] text-left text-[14px]'>
            <thead className='border-b border-gray-200 bg-white'>
              <tr className='text-[14px] uppercase tracking-wider text-gray-500'>
                <th className='px-5 py-4.5 font-semibold'>Category</th>
                <th className='px-5 py-4.5 font-semibold'>Children</th>
                <th className='px-5 py-4.5 font-semibold'>Courses</th>
                <th className='px-5 py-4.5 font-semibold'>Active</th>
                <th className='px-5 py-4.5' />
              </tr>
            </thead>

            <tbody className='bg-white'>
              {adminCategoryTree.map((category) => (
                <Tree key={category.id} category={category} depth={0} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

export default AdminCategoriesPage
