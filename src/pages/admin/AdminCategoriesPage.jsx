import React, { useState } from 'react'
import DashboardSectionHeader from '../../components/ui/DashboardSectionHeader'
import Button from '../../components/ui/Button'
import { FiChevronRight } from 'react-icons/fi'
import { formatNum } from '../help/helper'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { adminCategoryQuery } from '../../lib/mutationQueries/Admin'
import Loader from '../../components/ui/Loader'
import AddCategory from '../../components/modals/AddCategory'
import { confirmModal } from '../../components/helpers/confirmModal'
import api from '../../api/api'
import toast from 'react-hot-toast'

const Tree = ({ category, depth, onAddSubCategory, onDeleteCategory, deleteCategory, onToggleActive, toggleCategoryActive, onEditCategory }) => {
  const [isOpen, setIsOpen] = useState(false)
  const children = category.children ?? []
  const haveChildren = children.length > 0
  const isActive = category.is_active
  const isToggling = toggleCategoryActive.isPending && toggleCategoryActive.variables?.id === category.id;
  const isDeleting = deleteCategory.isPending && deleteCategory.variables === category.id

  return (
    <>

      <tr className='relative border-b border-gray-100 last:border-0 hover:bg-slate-50/60 '>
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
              checked={Boolean(isActive)}
              className='sr-only'
              onChange={(e) => onToggleActive(category, e.target.checked)}
            />

            <span className={`relative h-6 w-11 rounded-full transition-colors ${isActive ? 'bg-primary' : 'bg-gray-200'
              }`}>
              <span className={`absolute left-0.5 top-0.5 size-5 rounded-full bg-white transition-transform ${isActive ? 'translate-x-5' : ''
                }`} />
            </span>
          </label>
        </td>

        <td className='px-5 py-4.5'>
          <div className='flex items-center justify-end gap-2'>
            <Button
              btnType='secondary'
              className='h-8 px-3 text-[12px]'
              onClick={() => onAddSubCategory(category)}
            >
              + Sub category
            </Button>
            <Button btnType='secondary' className='h-8 px-3 text-[12px]' onClick={() => onEditCategory(category)}>
              Edit
            </Button>
            {
              (category.course_count === 0 && !haveChildren) &&
              <Button
                btnType='reject'
                className='h-8 px-3 text-[12px]'
                isLoading={isDeleting}
                onClick={() => onDeleteCategory(category)}
              >
                Delete
              </Button>
            }
          </div>
        </td>

        {isToggling && (
          <td className='absolute inset-0 z-10 border-0 p-0'>
            <div className='flex h-full w-full items-center justify-center bg-white/70 backdrop-blur-[1px]'>
              <Loader label='' />
            </div>
          </td>
        )}
      </tr>
      {
        isOpen && children.map((c) => (
          <Tree
            key={c.id}
            category={c}
            depth={depth + 1}
            onAddSubCategory={onAddSubCategory}
            onDeleteCategory={onDeleteCategory}
            deleteCategory={deleteCategory}
            onToggleActive={onToggleActive}
            toggleCategoryActive={toggleCategoryActive}
            onEditCategory={onEditCategory}
          />
        ))
      }
    </>
  )
}

const AdminCategoriesPage = () => {
  const queryClient = useQueryClient()
  const { data, isPending } = useQuery(adminCategoryQuery())
  const adminCategoryTree = data ?? []
  // const getOnlyIds = (nodes) => nodes.flatMap(n => [{parentId:n.parent,name:n.name}, ...getOnlyIds(n.children || [])])
  // const flatTree =  getOnlyIds(data ?? []);

  const [addCategoryParent, setAddCategoryParent] = useState(null)
  const [editCategoryParent, setEditCategoryParent] = useState(null)


  const deleteCategory = useMutation({
    mutationFn: (id) =>
      api.delete(`/api/admin/categories/${id}/`).then((res) => res.data),
    onSuccess: () => {
      toast.success('Category deleted.')
      queryClient.invalidateQueries({ queryKey: ['admin-categories'] })
    },
    onError: () =>
      toast.error(
        'Could not delete category.',
      ),
  })

  const openAddCategory = (category = null) => {
    setAddCategoryParent(
      category
        ? { parentId: category.id, parentName: category.name }
        : { parentId: null, parentName: null },
    )
  }
const openEditCategory = (category = null) => {
  
    setEditCategoryParent({...category,parentId:category.parent})
  }
  const toggleCategoryActive = useMutation({
    mutationFn: ({ id, is_active }) =>
      api
        .patch(`/api/admin/categories/${id}/`, { is_active })
        .then((res) => res.data),
    onSuccess: () => {
      return queryClient.invalidateQueries({ queryKey: ['admin-categories'] })
    },
  })

  const handleToggleActive = (category, isActive) => {
    toggleCategoryActive.mutate(
      { id: category.id, is_active: isActive },
      {
        onError: () => {
          toast.error('Could not update category status.')
        },
      },
    )
  }

  const handleDeleteCategory = (category) => {
    confirmModal.negative(
      'Delete category?',
      `Are you sure you want to delete "${category.name}"? This cannot be undone.`,
      () => deleteCategory.mutate(category.id),
    )
  }

  if (isPending) {
    return <Loader label='' fullPage={true} />
  }
  
  return (
    <>
      <DashboardSectionHeader
        title="Categories"
        subtitle="Hierarchical categories used across the catalog."
        action={
          <Button onClick={() => openAddCategory()}>
            + Add category
          </Button>
        }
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
                <Tree
                  key={category.id}
                  category={category}
                  depth={0}
                  onAddSubCategory={openAddCategory}
                  onDeleteCategory={handleDeleteCategory}
                  deleteCategory={deleteCategory}
                  onToggleActive={handleToggleActive}
                  toggleCategoryActive={
                    toggleCategoryActive
                  }
                  onEditCategory={openEditCategory}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {addCategoryParent && (
        <AddCategory
          parentId={addCategoryParent.parentId}
          parentName={addCategoryParent.parentName}
          onClose={() => setAddCategoryParent(null)}
        />
      )}
      {editCategoryParent && (
        <AddCategory
          parentId={editCategoryParent?.parent}
          name={editCategoryParent?.name || ""}
          slug={editCategoryParent?.slug || ""}
          description={editCategoryParent?.description || ""}
          is_active={editCategoryParent?.is_active}
          isEdit={true}
          categoryId={editCategoryParent?.id }
          parentName={editCategoryParent?.parentName}
          onClose={() => setEditCategoryParent(null)}
        />
      )}
    </>
  )
}

export default AdminCategoriesPage
