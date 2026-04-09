import * as React from "react";

import "./styles.css";
import { alias, foundation, semantic } from "../tokens";
import { cx, type CssVars } from "../components/utils";

export type FormSection = {
  columns?: 1 | 2;
  description?: React.ReactNode;
  fields: React.ReactNode;
  title?: React.ReactNode;
};

export type FormLayoutVariant = "centered-single-column" | "sectioned" | "in-drawer";

export type FormLayoutProps = {
  className?: string;
  footer?: React.ReactNode;
  sections: FormSection[];
  title?: React.ReactNode;
  variant?: FormLayoutVariant;
};

export function FormLayout({ className, footer, sections, title, variant = "sectioned" }: FormLayoutProps) {
  const cssVars: CssVars = {
    "--rssc-form-max-width": `${variant === "in-drawer" ? 9999 : alias.layout.formMaxWidth}px`,
    "--rssc-form-gap": `${foundation.spacing["6"]}px`,
    "--rssc-form-title-color": semantic.color.text.primary,
    "--rssc-form-description-color": semantic.color.text.secondary,
  };

  return (
    <div className={cx("rssc-form-layout", className)} style={cssVars}>
      {title ? <div className="rssc-page-header__title">{title}</div> : null}
      {sections.map((section, index) => (
        <section className="rssc-form-layout__section" key={index}>
          {section.title || section.description ? (
            <div className="rssc-form-layout__section-header">
              {section.title ? <div className="rssc-form-layout__section-title">{section.title}</div> : null}
              {section.description ? (
                <div className="rssc-form-layout__section-description">{section.description}</div>
              ) : null}
            </div>
          ) : null}
          <div className="rssc-form-layout__section-fields" data-columns={section.columns ?? 1}>
            {section.fields}
          </div>
        </section>
      ))}
      {footer ? <div className="rssc-form-layout__footer">{footer}</div> : null}
    </div>
  );
}
