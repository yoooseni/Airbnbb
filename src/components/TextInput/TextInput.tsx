import { forwardRef, useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import "./TextInput.css";

export interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "endContent"> {
  label?: string;
  helperText?: string;
  invalid?: boolean;
  endContent?: ReactNode;
}

function ErrorIcon() {
  return (
    <svg className="ds-textinput__error-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M8 0C3.58011 0 0 3.58003 0 8C0 12.42 3.58003 16 8 16C12.42 16 16 12.4197 16 8C16 3.58035 12.42 0 8 0ZM7.1161 4.0663H8.8839V9.0165H7.1161V4.0663ZM8 11.9337C7.5138 11.9337 7.1161 11.536 7.1161 11.0498C7.1161 10.5636 7.51382 10.1659 8 10.1659C8.48618 10.1659 8.8839 10.5636 8.8839 11.0498C8.8839 11.536 8.48618 11.9337 8 11.9337Z" fill="currentColor" />
    </svg>
  );
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(function TextInput(
  { label, helperText, invalid = false, endContent, className, id: idProp, placeholder = " ", "aria-describedby": describedBy, ...rest },
  ref,
) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const helpId = `${id}-help`;
  const described = [describedBy, helperText ? helpId : null].filter(Boolean).join(" ") || undefined;

  return (
    <div className={["ds-textinput", className].filter(Boolean).join(" ")} data-testid="ds-textinput">
      {label ? (
        <label className="ds-textinput__label" htmlFor={id}>
          {label}
        </label>
      ) : null}
      <div className="ds-textinput__field-wrapper" data-invalid={invalid || undefined}>
        <div className="ds-textinput__field-row">
          <input
            ref={ref}
            id={id}
            className="ds-textinput__input"
            placeholder={placeholder}
            aria-invalid={invalid || undefined}
            aria-describedby={described}
            {...rest}
          />
          {endContent ? <div className="ds-textinput__end-content">{endContent}</div> : null}
        </div>
      </div>
      {helperText ? (
        <span id={helpId} className={invalid ? "ds-textinput__help ds-textinput__help--invalid" : "ds-textinput__help"}>
          {invalid ? <ErrorIcon /> : null}
          {helperText}
        </span>
      ) : null}
    </div>
  );
});
