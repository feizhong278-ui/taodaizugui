interface GuiHeatDiagramProps {
  src: string;
  caption?: string;
}

/**
 * A schematic of how the three bag legs could meet a fire, based on the
 * supplied archive's explanation. It is an interpretive diagram, not a
 * measured thermal simulation.
 */
export function GuiHeatDiagram({ src, caption = '三足受火 · 加热方式示意' }: GuiHeatDiagramProps) {
  return (
    <figure className="form-diagram gui-diagram gui-heat-diagram">
      <div className="form-diagram__frame gui-diagram__frame">
        <div className="gui-diagram__stage gui-diagram__stage--heat">
          <span className="gui-diagram__firelight" aria-hidden="true" />
          <img className="gui-diagram__image" src={src} alt="" aria-hidden="true" loading="lazy" decoding="async" />
          <svg
            className="gui-diagram__overlay"
            viewBox="0 0 640 480"
            fill="none"
            aria-hidden="true"
          >
            <g className="gui-diagram__heat-waves">
              <path d="M 236 348 C 216 310 228 286 248 260" />
              <path d="M 398 340 C 422 300 408 274 388 250" />
              <path d="M 310 350 C 298 314 306 288 320 266" />
            </g>
            <g className="gui-diagram__flames">
              <path d="M 312 462 C 294 432 306 410 326 386 C 330 414 348 424 342 450 C 337 466 322 472 312 462 Z" />
              <path d="M 352 456 C 340 438 348 424 360 408 C 364 428 376 432 372 450 C 369 462 358 466 352 456 Z" />
              <path d="M 278 458 C 266 442 274 428 286 414 C 290 432 302 438 298 452 C 295 464 284 468 278 458 Z" />
            </g>
            <g className="gui-diagram__marker">
              <circle cx="350" cy="348" r="15" />
              <text x="350" y="354">1</text>
              <circle cx="170" cy="302" r="15" />
              <text x="170" y="308">2</text>
            </g>
          </svg>
        </div>
      </div>
      <figcaption>
        <span>{caption}</span>
        <span>受热方式示意 · 非实测热力分布</span>
        <div className="gui-diagram__legend">
          <span><em>1</em> 火焰与热气</span>
          <span><em>2</em> 袋足周围受热面</span>
        </div>
      </figcaption>
    </figure>
  );
}
