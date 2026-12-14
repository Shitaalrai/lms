const Input = ({ label, icon, iconRight, onChange, iconPlacement = "left", id, className = '', ...props }) => {
  const isLeft = iconPlacement === "left"

  const iconPosition = isLeft ? "left-3" : "right-3"
  const paddingLeft = icon && isLeft ? "pl-10" : "pl-3.5"
  const paddingRight = icon && !isLeft ? "pr-10" : "pr-3.5"

  return (
    <div>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-[13px] font-semibold text-slate-900">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className={`absolute ${iconPosition} top-1/2 -translate-y-1/2 text-slate-500`}>
            {icon}
          </span>
        )}
        {
          iconRight && (<span className={`absolute right-3 top-1/2 -translate-y-1/2 text-slate-500`}>
            {iconRight}
          </span>)
        }
        <input
          onChange={onChange}
          id={id}
          className={`h-[42px] w-full rounded-[10px] border border-slate-200 bg-white ${paddingLeft} ${paddingRight} text-sm text-slate-900 outline-none transition-[border-color,box-shadow] placeholder:text-slate-500 focus:border-slate-400 focus:ring-4 focus:ring-slate-200/60 focus:shadow-[0_0_12px_rgba(148,163,184,0.35)] ${className}`}
          {...props}
        />
      </div>
    </div>
  )
}

export default Input