import React from 'react'
import DashboardSectionHeader from '../../components/ui/DashboardSectionHeader'
import Button from '../../components/ui/Button'
import { formatNum } from '../help/helper'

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
    course_count: 128,
    children: [
      {
        id: "cat-02",
        parent: "cat-01",
        name: "Web Development",
        slug: "web-development",
        description: "",
        is_active: true,
        level: 1,
        is_leaf: true,
        full_path: "Programming > Web Development",
        children_count: "0",
        course_count: 74,
        children: [],
      },
      {
        id: "cat-03",
        parent: "cat-01",
        name: "Mobile Development",
        slug: "mobile-development",
        description: "",
        is_active: true,
        level: 1,
        is_leaf: true,
        full_path: "Programming > Mobile Development",
        children_count: "0",
        course_count: 39,
        children: [],
      },
      {
        id: "cat-04",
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
    id: "cat-05",
    parent: null,
    name: "Design",
    slug: "design",
    description: "",
    is_active: true,
    level: 0,
    is_leaf: false,
    full_path: "Design",
    children_count: "2",
    course_count: 74,
    children: [
      {
        id: "cat-06", parent: "cat-05", name: "UI/UX Design", slug: "ui-ux-design", description: "",
        is_active: true, level: 1, is_leaf: true, full_path: "Design > UI/UX Design",
        children_count: "0", course_count: 41, children: [],
      },
      {
        id: "cat-07", parent: "cat-05", name: "Graphic Design", slug: "graphic-design", description: "",
        is_active: true, level: 1, is_leaf: true, full_path: "Design > Graphic Design",
        children_count: "0", course_count: 33, children: [],
      },
    ],
  },
  {
    id: "cat-08", parent: null, name: "Business", slug: "business", description: "",
    is_active: true, level: 0, is_leaf: true, full_path: "Business",
    children_count: "0", course_count: 96, children: [],
  },
  {
    id: "cat-09", parent: null, name: "Language", slug: "language", description: "",
    is_active: false, level: 0, is_leaf: true, full_path: "Language",
    children_count: "0", course_count: 61, children: [],
  },
];

const parentCategories = adminCategoryTree.filter(
  (category) => category.parent === null
)

const AdminCategoriesPage = () => {
  return (
    <>
      <DashboardSectionHeader
        title="Categories"
        subtitle="Hierarchical categories used across the catalog."
      />

      <div className='card mt-6 overflow-hidden p-0'>
        <div className='w-full overflow-x-auto'>
          <table className='w-full min-w-[840px] text-left text-[14px]'>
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
              {parentCategories.map((category) => (
                <tr
                  key={category.id}
                  className='border-b border-gray-100 last:border-0 hover:bg-slate-50/60'
                >
                  <td className='px-5 py-4.5 whitespace-nowrap'>
                    <p className='font-semibold'>{category.name}</p>
                    <p className='text-[12px] text-gray-400'>
                      {category.description || category.slug}
                    </p>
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
                      <Button
                        btnType='secondary'
                        className='h-8 px-3 text-[12px]'
                      >
                        Edit
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

export default AdminCategoriesPage
