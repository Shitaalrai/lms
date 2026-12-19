import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Modal from "../ui/Modal";
import Input from "../ui/Input";
import Button from "../ui/Button";
import toast from "react-hot-toast";
import api from "../../api/api";

const SLUG_PATTERN = /^[-a-zA-Z0-9_]+$/;

const AddCategory = ({ categoryId = null, parentId = null, parentName = null, name = "", slug = "", description = "", is_active = true, isEdit = false, onClose }) => {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    name: name,
    slug: slug,
    description: description,
    is_active: is_active,
  });
  const createCategory = useMutation({
    mutationFn: (categoryData) =>
      api.post("/api/admin/categories/", categoryData).then((res) => res.data),
    onSuccess: () => {
      toast.success("Category created.");
      queryClient.invalidateQueries({ queryKey: ["admin-categories"] });
      onClose();
    },
    onError: (error) =>
      toast.error(
        error?.response?.data?.parent?.[0] ?? "Could not create category.",
      ),
  });

  const updateCategory = useMutation({
    mutationFn: (categoryData) =>
      api
        .patch(`/api/admin/categories/${categoryId}/`, categoryData)
        .then((res) => res.data),
    onSuccess: () => {
      toast.success("Category updated.");
      queryClient.invalidateQueries({ queryKey: ["admin-categories"] });
      onClose();
    },
    onError: (error) =>
      toast.error(
        error?.response?.data?.parent?.[0] ??
        "Could not update category.",
      ),
  });

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const name = formData.name.trim();
    const slug = formData.slug.trim();

    if (!name) {
      toast.error("Give the category a name.");
      return;
    }

    if (name.length > 100) {
      toast.error("Name must be 100 characters or fewer.");
      return;
    }

    if (!slug) {
      toast.error("Give the category a slug.");
      return;
    }

    if (slug.length > 150) {
      toast.error("Slug must be 150 characters or fewer.");
      return;
    }

    if (!SLUG_PATTERN.test(slug)) {
      toast.error("Slug can only contain letters, numbers, - and _.");
      return;
    }

    const payload = {
      name,
      slug,
      parent: parentId ?? null,
      description: formData.description.trim(),
      is_active: formData.is_active,
    };

    if (isEdit) {

      updateCategory.mutate(payload);
      return;
    }

    createCategory.mutate(payload);
  };

  const isSubmitting = isEdit
    ? updateCategory.isPending
    : createCategory.isPending;

  return (
    <Modal
      title={parentId ? `${isEdit ? "Edit" : "Add"} sub-category` : `${isEdit ? "Edit" : "Add"} category`}
      subtitle={
        parentName
          ? `Inside ${parentName}`
          : "Top-level category"
      }
      onClose={onClose}
    >
      <form className="mt-5 flex flex-col gap-3" onSubmit={handleSubmit}>
        <Input
          id="category-name"
          name="name"
          label="Name"
          placeholder="Web Development"
          maxLength={100}
          value={formData.name}
          onChange={handleChange}
          disabled={isSubmitting}
        />

        <Input
          id="category-slug"
          name="slug"
          label="Slug"
          placeholder="web-development"
          maxLength={150}
          value={formData.slug}
          onChange={handleChange}
          disabled={isSubmitting}
        />

        <div>
          <label
            htmlFor="category-description"
            className="mb-1.5 block text-[13px] font-semibold text-slate-900"
          >
            Description
          </label>
          <textarea
            id="category-description"
            name="description"
            rows={3}
            placeholder="Plain text description (optional)"
            value={formData.description}
            onChange={handleChange}
            disabled={isSubmitting}
            className="w-full rounded-[10px] border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition-[border-color,box-shadow] placeholder:text-slate-500 focus:border-slate-400 focus:ring-4 focus:ring-slate-200/60"
          />
        </div>

        {!isEdit && (<div>
          <p className="mb-1.5 text-[13px] font-semibold text-slate-900">
            Parent
          </p>
          <div className="flex h-[42px] items-center rounded-[10px] border border-slate-200 bg-slate-50 px-3.5 text-sm text-gray-500">
            {parentName ?? "None (top-level)"}
          </div>
        </div>)}

        <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-slate-100 bg-slate-50/60 p-3">
          <span>
            <span className="block text-[13px] font-semibold text-slate-900">
              Active
            </span>
            <span className="block text-[12px] text-gray-400">
              Inactive categories are hidden from the filter.
            </span>
          </span>
          <input
            type="checkbox"
            name="is_active"
            checked={formData.is_active}
            onChange={handleChange}
            disabled={isSubmitting}
            className="size-4 shrink-0 cursor-pointer accent-primary"
          />
        </label>

        <div className="mt-2 flex justify-end gap-2">
          <Button
            btnType="secondary"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            {isEdit ? "Update category" : "Create category"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddCategory;
