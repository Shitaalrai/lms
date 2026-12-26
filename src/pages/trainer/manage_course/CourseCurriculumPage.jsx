import React, { useEffect, useRef, useState } from "react";
import Badge from "../../../components/ui/Badge";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import Loader from "../../../components/ui/Loader";
import Modal from "../../../components/ui/Modal";
import Tag from "../../../components/ui/Tag";
import CourseAddModal from "../../../components/modals/CourseAddModal";
import EditArticleModal from "../../../components/modals/EditArticleModal";
import EditDocumentModal from "../../../components/modals/EditDocumentModal";
import { confirmModal } from "../../../components/helpers/confirmModal";
import { FaChevronDown, FaPlus } from "react-icons/fa6";
import { BsThreeDots } from "react-icons/bs";
import {
  FiEdit2,
  FiEye,
  FiEyeOff,
  FiExternalLink,
  FiFileText,
  FiPaperclip,
  FiPlayCircle,
  FiPlus,
  FiPower,
  FiTrash2,
} from "react-icons/fi";
import { LuFileX } from "react-icons/lu";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useOutletContext } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../../api/api";

/*
  This page manages the curriculum (sections + lessons) of one course.

  Components in this file:
  - CourseCurriculumPage : loads sections from API and shows the page
  - CourseSection        : one section card with its lessons
  - LessonRow            : one lesson row (badges, actions, preview, modals)
  - LessonMenu           : three-dot menu (edit title, preview, active, delete)
  - EditLessonTitleModal : modal to rename a lesson
  - NewSectionForm       : form to create a new section
*/

// ----------------------------- helpers -----------------------------

// Article content comes from API as { content: "<p>...</p>" }
// but this also supports a plain string.
const getArticleHtml = (articleContent) => {
  if (!articleContent) return "";
  if (typeof articleContent === "string") return articleContent;
  return articleContent.content ?? "";
};

// Document comes from API as { id, file: "url" }
const getDocumentUrl = (document) => {
  if (!document) return "";
  if (typeof document === "string") return document;
  return document.file ?? "";
};

// Simple version of the lesson content: "article", "document" or "none".
// (We are not handling videos for now.)
const getContentType = (lesson) => {
  if (getArticleHtml(lesson.article_content)) return "article";
  if (getDocumentUrl(lesson.document)) return "document";
  return "none";
};

// Pick a readable error message from an API error response.
const getApiError = (error, fallback) =>
  error?.response?.data?.title?.[0] ??
  error?.response?.data?.detail ??
  fallback;

// Refresh the data shown on this page after any change.
const refreshCurriculum = (queryClient, courseId) => {
  queryClient.invalidateQueries({
    queryKey: ["course-curriculum", courseId],
  });
  queryClient.invalidateQueries({ queryKey: ["trainer-courses"] });
};

// ----------------------------- section form -----------------------------

const NewSectionForm = ({ sectionNumber, courseId, cancel }) => {
  const queryClient = useQueryClient();
  const [title, setTitle] = useState("");

  const createSection = useMutation({
    mutationFn: (payload) =>
      api.post(`/api/courses/${courseId}/sections/`, payload),
    onSuccess: () => {
      toast.success("Section added.");
      refreshCurriculum(queryClient, courseId);
      cancel();
    },
    onError: (error) =>
      toast.error(getApiError(error, "Could not add section.")),
  });

  const isSaving = createSection.isPending;

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanTitle = title.trim();

    if (!cleanTitle) {
      toast.error("Section title is required.");
      return;
    }

    createSection.mutate({ title: cleanTitle });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="card ring-primary ring-2 ring-offset-1"
    >
      <div className="flex justify-between mb-1.5">
        <span className="text-[16px] font-semibold">New section</span>
        <span className="text-[14px] font-semibold text-gray-400">
          section {sectionNumber}
        </span>
      </div>

      <div className="mt-4 flex flex-col gap-3">
        <Input
          id="new-section"
          name="title"
          label="Section title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={255}
          disabled={isSaving}
          autoFocus
        />
        <span className="text-[12px] text-gray-400">
          Group related lessons, for example "Getting started" or "React
          fundamentals".
        </span>
      </div>

      <div className="mt-2 flex gap-4 justify-end">
        <Button btnType="secondary" onClick={cancel} disabled={isSaving}>
          Cancel
        </Button>
        <Button
          type="submit"
          btnType="primary"
          isLoading={isSaving}
          disabled={!title.trim()}
        >
          Add section
        </Button>
      </div>
    </form>
  );
};



const EditLessonTitleModal = ({ lesson, courseId, onClose }) => {
  const queryClient = useQueryClient();
  const [title, setTitle] = useState(lesson?.title ?? "");

  const updateTitle = useMutation({
    mutationFn: (nextTitle) =>
      api.patch(`/api/courses/lessons/${lesson.id}/`, { title: nextTitle }),
    onSuccess: () => {
      toast.success("Lesson title updated.");
      refreshCurriculum(queryClient, courseId);
      onClose();
    },
    onError: (error) =>
      toast.error(getApiError(error, "Could not update lesson title.")),
  });

  const isSaving = updateTitle.isPending;

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanTitle = title.trim();

    if (!cleanTitle) {
      toast.error("Lesson title is required.");
      return;
    }

    updateTitle.mutate(cleanTitle);
  };

  return (
    <Modal
      title="Edit lesson title"
      subtitle="Students will see the updated title."
      onClose={isSaving ? () => {} : onClose}
    >
      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4">
        <Input
          id={`edit-lesson-title-${lesson.id}`}
          name="title"
          label="Lesson title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={255}
          disabled={isSaving}
          autoFocus
        />

        <div className="flex justify-end gap-3">
          <Button btnType="secondary" onClick={onClose} disabled={isSaving}>
            Cancel
          </Button>
          <Button
            type="submit"
            btnType="primary"
            isLoading={isSaving}
            disabled={!title.trim()}
          >
            Save
          </Button>
        </div>
      </form>
    </Modal>
  );
};

// ----------------------------- lesson three-dot menu -----------------------------

const LessonMenu = ({ lesson, courseId }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const menuRef = useRef(null);
  const queryClient = useQueryClient();

  // Close the menu when the user clicks anywhere outside it.
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // Change is_preview or is_active.
  const toggleField = useMutation({
    mutationFn: (payload) =>
      api.patch(`/api/courses/lessons/${lesson.id}/`, payload),
    onSuccess: () => {
      toast.success("Lesson updated.");
      refreshCurriculum(queryClient, courseId);
    },
    onError: (error) =>
      toast.error(getApiError(error, "Could not update lesson.")),
  });

  const deleteLesson = useMutation({
    mutationFn: () => api.delete(`/api/courses/lessons/${lesson.id}/`),
    onSuccess: () => {
      toast.success("Lesson deleted.");
      refreshCurriculum(queryClient, courseId);
    },
    onError: (error) =>
      toast.error(getApiError(error, "Could not delete lesson.")),
  });

  const isBusy = toggleField.isPending || deleteLesson.isPending;

  const handleToggle = (field) => {
    setIsOpen(false);
    toggleField.mutate({ [field]: !lesson[field] });
  };

  const handleDelete = () => {
    setIsOpen(false);
    confirmModal.negative(
      "Delete lesson?",
      `Are you sure you want to delete "${lesson.title}"? This cannot be undone.`,
      () => deleteLesson.mutate(),
    );
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        aria-label="Lesson actions"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className="lesson-icon-btn"
      >
        <BsThreeDots size={18} />
      </button>

      {isOpen && (
        <div
          role="menu"
          className="absolute right-0 z-30 mt-1 w-52 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg"
        >
          <button
            type="button"
            role="menuitem"
            className="lesson-menu-item"
            onClick={() => {
              setIsOpen(false);
              setShowEditModal(true);
            }}
          >
            <FiEdit2 size={14} /> Edit title
          </button>

          <button
            type="button"
            role="menuitem"
            className="lesson-menu-item"
            disabled={isBusy}
            onClick={() => handleToggle("is_preview")}
          >
            {lesson.is_preview ? <FiEyeOff size={14} /> : <FiEye size={14} />}
            {lesson.is_preview ? "Remove free preview" : "Mark free preview"}
          </button>

          <button
            type="button"
            role="menuitem"
            className="lesson-menu-item"
            disabled={isBusy}
            onClick={() => handleToggle("is_active")}
          >
            <FiPower size={14} />
            {lesson.is_active ? "Deactivate" : "Activate"}
          </button>

          <div className="my-1 border-t border-slate-100" />

          <button
            type="button"
            role="menuitem"
            className="lesson-menu-item lesson-menu-item-danger"
            disabled={isBusy}
            onClick={handleDelete}
          >
            <FiTrash2 size={14} /> Delete lesson
          </button>
        </div>
      )}

      {showEditModal && (
        <EditLessonTitleModal
          lesson={lesson}
          courseId={courseId}
          onClose={() => setShowEditModal(false)}
        />
      )}
    </div>
  );
};

// ----------------------------- lesson icon -----------------------------

const LessonContentIcon = ({ lesson }) => {
  if (lesson.video_content) {
    return <FiPlayCircle size={20} className="shrink-0 text-purple-600" />;
  }
  if (lesson.article_content) {
    return <FiFileText size={20} className="shrink-0 text-blue-600" />;
  }
  if (lesson.document) {
    return <FiPaperclip size={20} className="shrink-0 text-amber-600" />;
  }
  return <LuFileX size={20} className="shrink-0 text-slate-400" />;
};

// ----------------------------- one lesson row -----------------------------

const LessonRow = ({ lesson, courseId }) => {
  const [showPreview, setShowPreview] = useState(false);
  const [showArticleModal, setShowArticleModal] = useState(false);
  const [showDocumentModal, setShowDocumentModal] = useState(false);
  const [showAddContent, setShowAddContent] = useState(false);

  const articleHtml = getArticleHtml(lesson.article_content);
  const documentUrl = getDocumentUrl(lesson.document);
  const contentType = getContentType(lesson);

  const hasArticle = contentType === "article";
  const hasDocument = contentType === "document";
  const hasContent = contentType !== "none";

  return (
    <div className="flex flex-col justify-center w-full border-t border-gray-200">
      {/* Lesson title + badges + action buttons */}
      <div className="flex p-2 justify-between">
        <span className="flex items-center gap-3 text-[14px] p-2">
          <LessonContentIcon lesson={lesson} />
          {lesson.title}
        </span>

        <div className="flex items-center gap-4">
          {lesson.is_preview && (
            <Badge badgeType="published">Free preview</Badge>
          )}

          <Badge badgeType={lesson.is_active ? "published" : "draft"}>
            {lesson.is_active ? "Active" : "Inactive"}
          </Badge>

          {hasArticle && <Badge badgeType="review">Article</Badge>}
          {hasDocument && <Badge badgeType="pending">Document</Badge>}
          {!hasContent && <Badge badgeType="draft">No content</Badge>}

          {/* Article preview: expand / collapse */}
          {hasArticle && (
            <button
              type="button"
              aria-label={
                showPreview ? "Hide lesson content" : "Preview lesson content"
              }
              aria-expanded={showPreview}
              onClick={() => setShowPreview((prev) => !prev)}
              className="lesson-icon-btn"
            >
              <FaChevronDown
                size={14}
                className={`transition-transform duration-200 ${
                  showPreview ? "rotate-180" : ""
                }`}
              />
            </button>
          )}

          {/* Document: open PDF in new tab */}
          {hasDocument && (
            <a
              href={documentUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Open document in new tab"
              title="Open document in new tab"
              className="lesson-icon-btn"
            >
              <FiExternalLink size={16} />
            </a>
          )}

          {/* Edit content icon (article or document) */}
          {hasContent ? (
            <button
              type="button"
              aria-label={
                hasArticle ? "Edit article" : "Upload new document"
              }
              onClick={() =>
                hasArticle
                  ? setShowArticleModal(true)
                  : setShowDocumentModal(true)
              }
              className="lesson-icon-btn"
            >
              <FiEdit2 size={16} />
            </button>
          ) : (
            <button
              type="button"
              aria-label="Add content"
              aria-expanded={showAddContent}
              onClick={() => setShowAddContent((prev) => !prev)}
              className="lesson-icon-btn"
            >
              <FiPlus size={16} />
            </button>
          )}

          <LessonMenu lesson={lesson} courseId={courseId} />
        </div>
      </div>

      {/* Inline panel to choose what content to add */}
      {showAddContent && (
        <div className="mx-4 mb-4 rounded-xl border border-gray-200 p-4 ring-primary ring-2 ring-offset-1">
          <p className="text-[13px] font-semibold text-slate-700">
            Add content for &ldquo;{lesson.title}&rdquo;
          </p>

          <div className="mt-2 flex items-center gap-2">
            <Tag
              tagType="chip"
              onClick={() => {
                setShowAddContent(false);
                setShowArticleModal(true);
              }}
            >
              <FiFileText size={14} /> Article
            </Tag>

            <Tag
              tagType="chip"
              onClick={() => {
                setShowAddContent(false);
                setShowDocumentModal(true);
              }}
            >
              <FiPaperclip size={14} /> Document
            </Tag>
          </div>
        </div>
      )}

      {/* Modals */}
      {showArticleModal && (
        <EditArticleModal
          lesson={lesson}
          courseId={courseId}
          onClose={() => setShowArticleModal(false)}
        />
      )}

      {showDocumentModal && (
        <EditDocumentModal
          lesson={lesson}
          courseId={courseId}
          onClose={() => setShowDocumentModal(false)}
        />
      )}

      {/* Article HTML preview */}
      {hasArticle && showPreview && (
        <div className="px-4 pb-4">
          <div
            className="articleClass"
            dangerouslySetInnerHTML={{ __html: articleHtml }}
          />
        </div>
      )}
    </div>
  );
};

// ----------------------------- one section card -----------------------------

const CourseSection = ({ section, courseId }) => {
  const [showAddLesson, setShowAddLesson] = useState(false);

  const lessons = section.lessons ?? [];
  const hasLessons = lessons.length > 0;

  return (
    <div className="card cursor-pointer">
      <div className="flex justify-between mb-1.5">
        <span className="text-[16px] font-semibold">
          {section.order}.{section.title}
        </span>

        <Button
          btnType="secondary"
          onClick={() => setShowAddLesson((prev) => !prev)}
        >
          <FaPlus /> Lesson
        </Button>
      </div>

      <div className="w-full border-t text-gray-200" />

      {hasLessons ? (
        lessons.map((lesson) => (
          <LessonRow key={lesson.id} lesson={lesson} courseId={courseId} />
        ))
      ) : (
        <p className="text-gray-400 text-sm p-4 text-center">
          No lessons added yet.
        </p>
      )}

      {showAddLesson && (
        <CourseAddModal
          section={section}
          courseId={courseId}
          cancel={() => setShowAddLesson(false)}
        />
      )}
    </div>
  );
};

// ----------------------------- main page -----------------------------

const CourseCurriculumPage = () => {
  const { courseData } = useOutletContext();
  const courseId = courseData?.id;
  const [showAddSection, setShowAddSection] = useState(false);

  // GET /api/courses/{courseId}/curriculums/
  const { data: sections = [], isPending } = useQuery({
    queryKey: ["course-curriculum", courseId],
    queryFn: async () => {
      const res = await api.get(`/api/courses/${courseId}/curriculums/`);
      return res.data;
    },
    enabled: Boolean(courseId),
  });

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="flex items-center justify-between w-full">
        <h1 className="text-xl font-bold">Curriculum</h1>

        {showAddSection ? (
          <Button
            btnType="secondary"
            onClick={() => setShowAddSection(false)}
          >
            Cancel
          </Button>
        ) : (
          <Button btnType="primary" onClick={() => setShowAddSection(true)}>
            <FaPlus /> Add section
          </Button>
        )}
      </div>

      {isPending ? (
        <Loader label="" />
      ) : (
        sections.map((section) => (
          <CourseSection key={section.id} section={section} courseId={courseId} />
        ))
      )}

      {showAddSection ? (
        <NewSectionForm
          sectionNumber={sections.length + 1}
          courseId={courseId}
          cancel={() => setShowAddSection(false)}
        />
      ) : (
        <button
          onClick={() => setShowAddSection(true)}
          className="border-2 border-gray-400 cursor-pointer border-dashed p-8 rounded-2xl flex justify-center items-center"
        >
          <p className="text-sm text-gray-400 font-semibold flex gap-2 items-center">
            <FaPlus /> Add another section
          </p>
        </button>
      )}
    </div>
  );
};

export default CourseCurriculumPage;
