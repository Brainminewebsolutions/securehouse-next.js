import { FIRE_DOOR_FAQS } from "@/lib/fire-resistant-doors-faq";

// Same Avada accordion markup as the rest of the site; components/AccordionToggle
// supplies the open/close behaviour. The FAQPage JSON-LD for this list is in
// lib/page-schemas.ts and is built from the same FIRE_DOOR_FAQS array.

const titleVars = {
  "--awb-text-color": "var(--awb-color6)",
  "--awb-margin-bottom": "30px",
  "--awb-margin-bottom-small": "24px",
  "--awb-font-size": "var(--awb-typography1-font-size)",
} as React.CSSProperties;

export default function FireDoorFaq() {
  return (
    <div
      className="fusion-fullwidth fullwidth-box fusion-builder-row-18 fusion-flex-container has-pattern-background has-mask-background hundred-percent-fullwidth non-hundred-percent-height-scrolling"
      style={{
        "--link_hover_color": "var(--awb-color5)",
        "--link_color": "var(--awb-color6)",
        "--awb-padding-right": "120px",
        "--awb-padding-left": "120px",
        "--awb-padding-right-small": "40px",
        "--awb-padding-left-small": "40px",
        "--awb-padding-bottom": "60px",
        "--awb-flex-wrap": "wrap",
      } as React.CSSProperties}
    >
      <div
        className="fusion-builder-row fusion-row fusion-flex-align-items-flex-start fusion-flex-content-wrap"
        style={{ width: "104% !important", maxWidth: "104% !important", marginLeft: "calc(-4% / 2)", marginRight: "calc(-4% / 2)" } as React.CSSProperties}
      >
        <div
          className="fusion-layout-column fusion_builder_column fusion_builder_column_1_1 1_1 fusion-flex-column"
          style={{
            "--awb-bg-size": "cover",
            "--awb-width-large": "100%",
            "--awb-spacing-right-large": "1.92%",
            "--awb-spacing-left-large": "1.92%",
            "--awb-width-medium": "100%",
            "--awb-width-small": "100%",
          } as React.CSSProperties}
        >
          <div className="fusion-column-wrapper fusion-column-has-shadow fusion-flex-justify-content-flex-start fusion-content-layout-column">
            <div className="fusion-title title fusion-title-8 fusion-sep-none fusion-title-text fusion-title-size-two" style={titleVars}>
              <h2
                className="fusion-title-heading title-heading-left fusion-responsive-typography-calculated"
                style={{ margin: 0, fontSize: "35px", lineHeight: 1.2, letterSpacing: 0, textTransform: "none" } as React.CSSProperties}
              >
                Frequently Asked Questions
              </h2>
            </div>
            <div
              className="accordian fusion-accordian"
              style={{
                "--awb-padding-bottom": "15px",
                "--awb-padding-left": "0px",
                "--awb-border-size": "0px",
                "--awb-icon-size": "18px",
                "--awb-content-font-size": "18px",
                "--awb-icon-alignment": "left",
                "--awb-hover-color": "var(--awb-color6)",
              } as React.CSSProperties}
            >
              <div className="panel-group fusion-toggle-icon-unboxed" id="accordion-fire-doors-faq">
                {FIRE_DOOR_FAQS.map((faq, i) => {
                  const id = `fire-door-faq-${i + 1}`;
                  return (
                    <div
                      className="fusion-panel panel-default fusion-toggle-no-divider"
                      key={id}
                      style={{ "--awb-title-color": "var(--awb-color6)", "--awb-content-color": "var(--awb-color6)" } as React.CSSProperties}
                    >
                      <div className="panel-heading">
                        <h3 className="panel-title toggle" id={`toggle_${id}`}>
                          <a
                            aria-controls={id}
                            aria-expanded="false"
                            data-parent="#accordion-fire-doors-faq"
                            data-target={`#${id}`}
                            data-toggle="collapse"
                            href={`#${id}`}
                            role="button"
                          >
                            <span aria-hidden="true" className="fusion-toggle-icon-wrapper">
                              <i aria-hidden="true" className="fa-fusion-box active-icon awb-icon-minus"></i>
                              <i aria-hidden="true" className="fa-fusion-box inactive-icon awb-icon-plus"></i>
                            </span>
                            <span className="fusion-toggle-heading">{faq.question}</span>
                          </a>
                        </h3>
                      </div>
                      <div aria-labelledby={`toggle_${id}`} className="panel-collapse collapse" id={id}>
                        <div className="panel-body toggle-content fusion-clearfix">
                          <p>{faq.answer}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
