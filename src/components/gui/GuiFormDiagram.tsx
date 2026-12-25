interface GuiFormDiagramProps {
  src: string;
  caption?: string;
}

/**
 * An original interpretive overlay on the supplied artifact photograph.
 * It marks the hollow bag legs and the connected cavity; it is not an
 * archaeological survey drawing or a measured section.
 */
export function GuiFormDiagram({ src, caption = '三足中空 · 与器身连通' }: GuiFormDiagramProps) {
  return (
    <figure className="form-diagram gui-diagram">
      <div className="form-diagram__frame gui-diagram__frame">
        <div className="gui-diagram__stage gui-diagram__stage--form">
          <img className="gui-diagram__image" src={src} alt="" aria-hidden="true" loading="lazy" decoding="async" />
          <svg
            className="gui-diagram__overlay"
            viewBox="0 0 598 757"
            fill="none"
            aria-hidden="true"
          >
            <g className="gui-diagram__cavity">
              <path d="M 204 58 C 200 108 210 158 239 208 C 258 242 274 258 282 296" />
              <path d="M 282 296 C 232 324 174 360 140 430 C 116 478 102 590 92 710" />
              <path d="M 282 296 C 326 330 378 366 408 440 C 430 510 450 604 462 710" />
              <path d="M 282 296 C 274 352 282 410 300 524" />
              <path d="M 204 58 C 228 52 253 48 276 47" />
            </g>
            <g className="gui-diagram__marker">
              <circle cx="128" cy="57" r="15" />
              <text x="128" y="63">1</text>
              <circle cx="438" cy="158" r="15" />
              <text x="438" y="164">2</text>
              <circle cx="136" cy="574" r="15" />
              <text x="136" y="580">3</text>
            </g>
          </svg>
        </div>
      </div>
      <figcaption>
        <span>{caption}</span>
        <span>结构示意 · 非考古测绘</span>
        <div className="gui-diagram__legend">
          <span><em>1</em> 流口</span>
          <span><em>2</em> 环形把手</span>
          <span><em>3</em> 中空袋足</span>
        </div>
      </figcaption>
    </figure>
  );
}
