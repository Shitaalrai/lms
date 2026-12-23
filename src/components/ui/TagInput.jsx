import React, { useState } from "react";
import Badge from "./Badge";
import { FiX } from "react-icons/fi";

const TagInput = ({
  id = "tags",
  name = "tags",
  label = "Tags",
  value = [],
  onChange,
  maxTags = 5,
  placeholder = "Type a tag and press Enter",
  helperText,
  disabled = false,
  className = "",
  inputClassName = "",
}) => {
  const [tagInput, setTagInput] = useState("");
  const isLimitReached = value.length >= maxTags;

  const normalize = (raw) => raw.trim().replace(/^#/, "").trim().toLowerCase();

  const addTags = (rawTags) => {
    const next = [...value];
    rawTags.forEach((raw) => {
      if (next.length >= maxTags) return;
      const tag = normalize(raw);
      if (!tag) return;
      if (next.some((existing) => existing.toLowerCase() === tag.toLowerCase())) return;
      next.push(tag);
    });
    onChange(next);
  };

  const addTag = (raw) => {
    addTags([raw]);
    setTagInput("");
  };

  const removeTag = (tagToRemove) => {
    onChange(value.filter((tag) => tag !== tagToRemove));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag(tagInput);
    }
  };

  const handleChange = (e) => {
    const nextValue = e.target.value;
    if (!nextValue.includes(",")) {
      setTagInput(nextValue);
      return;
    }
    const parts = nextValue.split(",");
    const rest = parts.pop();
    addTags(parts);
    setTagInput(rest);
  };

  const handleBlur = () => {
    if (tagInput.trim()) addTag(tagInput);
  };

  const resolvedHelper =
    helperText ??
    `${maxTags ? `Up to ${maxTags} tags. ` : ""}Press Enter or comma to add a tag.`;

  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-[13px] font-semibold text-slate-900">
          {label}
        </label>
      )}
      <div className="flex min-h-[42px] w-full flex-wrap items-center gap-1.5 rounded-[10px] border border-slate-200 bg-white px-2 py-1.5 transition-[border-color,box-shadow] focus-within:border-slate-400 focus-within:ring-4 focus-within:ring-slate-200/60 focus-within:shadow-[0_0_12px_rgba(148,163,184,0.35)]">
        {value.map((tag) => (
          <Badge key={tag} badgeType="draft" className="text-primary-dark! font-bold!">
            #{tag}
            <button
              type="button"
              className="cursor-pointer"
              onClick={() => removeTag(tag)}
              aria-label={`Remove ${tag}`}
              disabled={disabled}
            >
              <FiX size={12} />
            </button>
          </Badge>
        ))}
        <input
          id={id}
          name={name}
          type="text"
          value={tagInput}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onBlur={handleBlur}
          disabled={disabled || isLimitReached}
          placeholder={isLimitReached ? "Maximum tags reached" : placeholder}
          className={`min-w-[10rem] flex-1 bg-transparent px-1.5 py-1 text-sm text-slate-900 outline-none placeholder:text-slate-500 disabled:cursor-not-allowed ${inputClassName}`}
        />
      </div>
      {resolvedHelper && (
        <p className="text-gray-400 text-[12px]">{resolvedHelper}</p>
      )}
    </div>
  );
};

export default TagInput;
