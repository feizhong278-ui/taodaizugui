import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Expand } from 'lucide-react';
import type { Artifact } from '../types';
import type { ImageTarget } from '../types';
import { GuiFormDiagram } from './gui/GuiFormDiagram';
import { GuiHeatDiagram } from './gui/GuiHeatDiagram';
import { Reveal } from './Reveal';
import { scrollBehaviorPreference } from '../utils/motion';

interface ArchiveReaderProps {
  artifact: Artifact;
  active: boolean;
  memoryHref: string;
  onOpenImage: (target: ImageTarget) => void;
}

const PLANNED_CHAPTERS = [
  '文物概览',
  '基础档案',
  '器物之形',
  '功能之巧',
  '匠作之技',
  '文明之意',
  '资料来源',
];

export function ArchiveReader({ artifact, active, memoryHref, onOpenImage }: ArchiveReaderProps) {
  const sections = artifact.sections ?? [];
  const [activeSection, setActiveSection] = useState('archive-overview');

  const anchors = useMemo(() => {
    const list: Array<{ id: string; label: string }> = [];
    if (artifact.overview?.length || artifact.highlights?.length) {
      list.push({ id: 'archive-overview', label: '01 文物概览' });
    }
    if (artifact.basicInfo?.length) {
      list.push({ id: 'archive-basic', label: '02 基础档案' });
    }
    for (const section of sections) {
      list.push({ id: `archive-${section.id}`, label: `${section.number} ${section.title}` });
    }
    if (artifact.sources?.length) {
      list.push({ id: 'archive-sources', label: '07 资料来源' });
    }
    return list;
  }, [artifact, sections]);

  useEffect(() => {
    if (!active || anchors.length === 0) return;
    const elements = anchors
      .map((anchor) => document.getElementById(anchor.id))
      .filter((element): element is HTMLElement => Boolean(element));
    if (elements.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: '-28% 0px -58% 0px', threshold: 0 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [active, anchors]);

  const scrollTo = (id: string) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: scrollBehaviorPreference(), block: 'start' });
  };

  const pending = artifact.contentStatus === 'pending';

  if (pending) {
    return (
      <div className="archive archive--pending">
        <div className="archive__fade" aria-hidden="true" />
        <div className="archive__paper texture-paper">
          <div className="container archive__inner">
            <header className="archive-header">
              <div>
                <p className="eyebrow eyebrow--plain archive-kicker">THE ARCHIVE / 02</p>
                <h2>文物文化档案</h2>
              </div>
              <p className="archive-header__note">以博物院档案为准，逐件整理，不以同类器物资料替代。</p>
            </header>

            <div className="archive-pending">
              <Reveal className="archive-pending__visual">
                <div className="archive-pending__plate">
                  <img src={artifact.visual.src} alt={artifact.visual.alt} loading="lazy" decoding="async" />
                  <span className="archive-plate__label">造型示意</span>
                </div>
                <p className="archive-pending__caption">{artifact.visual.note ?? '造型示意图 · 待实物图像替换'}</p>
              </Reveal>

              <Reveal className="archive-pending__copy" delay={100}>
                <p className="eyebrow eyebrow--plain">ARCHIVE IN PREPARATION</p>
                <h3>档案编纂中</h3>
                <p className="archive-pending__lead">
                  {artifact.contentNotice ??
                    '这件器物的实物图像、讲解视频与文化档案仍在整理中。当前页面展示的是依据器物名称制作的造型示意与 IP 设定，考古信息将在资料到位后补充。'}
                </p>
                <p className="archive-pending__note">
                  我们不使用其他馆藏同类型器物的资料来替代它的档案。待实物图像、尺寸、出土信息与学术解读确认后，本页将按同一套档案结构逐章开放。
                </p>

                <div className="archive-pending__chapters" aria-label="待补充的档案章节">
                  {PLANNED_CHAPTERS.map((chapter, index) => (
                    <span key={chapter}>
                      <em>{String(index + 1).padStart(2, '0')}</em>
                      {chapter}
                    </span>
                  ))}
                </div>

                <div className="archive-pending__actions">
                  <Link to={memoryHref} className="text-link text-link--dark">
                    先记录我的故事 <ArrowRight size={15} strokeWidth={1.5} />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
          <ArchiveOutro memoryHref={memoryHref} />
        </div>
      </div>
    );
  }

  return (
    <div className="archive">
      <div className="archive__fade" aria-hidden="true" />
      <div className="archive__paper texture-paper">
        <div className="container archive__inner">
          <header className="archive-header">
            <div>
              <p className="eyebrow eyebrow--plain archive-kicker">THE ARCHIVE / 02</p>
              <h2>文物文化档案</h2>
            </div>
            <p className="archive-header__note">
              依据项目方提供的图文档案整理。
              <br />
              以博物馆藏品档案的方式，慢慢读懂一件器物。
            </p>
          </header>

          <div className="archive-layout">
            <aside className="archive-toc" aria-label="档案目录">
              <p className="archive-toc__label">CONTENTS</p>
              <nav>
                {anchors.map((anchor) => (
                  <button
                    key={anchor.id}
                    type="button"
                    className={`archive-toc__item${activeSection === anchor.id ? ' is-active' : ''}`}
                    onClick={() => scrollTo(anchor.id)}
                  >
                    {anchor.label}
                  </button>
                ))}
              </nav>
            </aside>

            <div className="archive-main">
              {artifact.overview?.length || artifact.highlights?.length ? (
                <section className="archive-section archive-overview" id="archive-overview">
                  <SectionHeading number="01" kicker="OVERVIEW" title="文物概览" subtitle={artifact.heroLine} />
                  <Reveal>
                    <div className="overview-grid">
                      <div className="overview-media">
                        <button
                          type="button"
                          className="overview-plate"
                          onClick={() =>
                            onOpenImage({
                              src: artifact.visual.src,
                              alt: artifact.visual.alt,
                              title: artifact.officialName ?? artifact.name,
                              caption: artifact.visual.note,
                            })
                          }
                          aria-label={`查看${artifact.name}高清图片`}
                        >
                          <img src={artifact.visual.src} alt={artifact.visual.alt} loading="lazy" decoding="async" />
                          <span className="overview-plate__zoom">
                            <Expand size={14} strokeWidth={1.4} /> 查看细节
                          </span>
                        </button>
                        <p className="overview-caption">
                          {artifact.visual.note ?? '实物图像'}
                          <span>点击图片可放大查看</span>
                        </p>
                      </div>

                      <div className="overview-copy">
                        <p className="overview-name">{artifact.officialName ?? artifact.name}</p>
                        <p className="overview-english">{artifact.englishName}</p>
                        {artifact.overview?.map((paragraph, index) => (
                          <p key={paragraph} className={index === 0 ? 'overview-lead' : ''}>
                            {paragraph}
                          </p>
                        ))}
                        {artifact.overviewQuote ? <blockquote className="archive-quote">{artifact.overviewQuote}</blockquote> : null}
                      </div>
                    </div>

                    {artifact.highlights?.length ? (
                      <div className="highlights">
                        {artifact.highlights.map((highlight) => (
                          <div className="highlight" key={`${highlight.label}-${highlight.value}`}>
                            <p className="highlight__value">
                              {highlight.value}
                              {highlight.unit ? <span>{highlight.unit}</span> : null}
                            </p>
                            <p className="highlight__label">{highlight.label}</p>
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </Reveal>
                </section>
              ) : null}

              {artifact.basicInfo?.length ? (
                <section className="archive-section" id="archive-basic">
                  <SectionHeading number="02" kicker="BASIC RECORD" title="基础档案" subtitle="器物的身份与来处" />
                  <Reveal>
                    <dl className="basic-grid">
                      {artifact.basicInfo.map((field) => (
                        <div className="basic-item" key={field.label}>
                          <dt>{field.label}</dt>
                          <dd>{field.value}</dd>
                        </div>
                      ))}
                    </dl>
                    {artifact.basicInfoNote ? <p className="basic-note">{artifact.basicInfoNote}</p> : null}
                  </Reveal>
                </section>
              ) : null}

              {sections.map((section) => (
                <section className="archive-section" id={`archive-${section.id}`} key={section.id}>
                  <SectionHeading
                    number={section.number}
                    kicker={section.kicker}
                    title={section.title}
                    subtitle={section.subtitle}
                  />
                  <div className={`archive-section__body archive-body--${section.id}`}>
                    {section.id === 'shape' || section.id === 'function' ? (
                      <>
                        <div className="shape-grid">
                          <Reveal className="section-prose">
                            {section.paragraphs.map((paragraph) => (
                              <p key={paragraph}>{paragraph}</p>
                            ))}
                            {section.quote ? <blockquote className="archive-quote">{section.quote}</blockquote> : null}
                          </Reveal>
                          {section.diagram === 'hollow-legs' ? (
                            <Reveal delay={100}>
                              <GuiFormDiagram
                                src={section.diagramSrc ?? artifact.visual.src}
                                caption={section.diagramCaption ?? '三足中空 · 与器身连通'}
                              />
                            </Reveal>
                          ) : null}
                          {section.diagram === 'heat' ? (
                            <Reveal delay={100}>
                              <GuiHeatDiagram
                                src={section.diagramSrc ?? artifact.visual.src}
                                caption={section.diagramCaption ?? '三足受火 · 加热方式示意'}
                              />
                            </Reveal>
                          ) : null}
                        </div>
                        {section.details?.length ? (
                          <DetailGrid details={section.details} onOpenImage={onOpenImage} />
                        ) : null}
                      </>
                    ) : null}

                    {section.id === 'craft' ? (
                      <Reveal className="section-prose">
                        {section.paragraphs.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                        {section.processes?.length ? (
                          <ol className="process-list" aria-label="制作工序">
                            {section.processes.map((process, index) => (
                              <li key={process}>
                                <span>{String(index + 1).padStart(2, '0')}</span>
                                {process}
                              </li>
                            ))}
                          </ol>
                        ) : null}
                        {section.quote ? <blockquote className="archive-quote">{section.quote}</blockquote> : null}
                      </Reveal>
                    ) : null}

                    {section.id === 'meaning' ? (
                      <Reveal className="section-prose section-prose--meaning">
                        {section.paragraphs.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                        {section.quote ? <blockquote className="archive-quote archive-quote--large">{section.quote}</blockquote> : null}
                      </Reveal>
                    ) : null}

                    {!['shape', 'function', 'craft', 'meaning'].includes(section.id) ? (
                      <Reveal className="section-prose">
                        {section.paragraphs.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                        {section.quote ? <blockquote className="archive-quote">{section.quote}</blockquote> : null}
                      </Reveal>
                    ) : null}
                  </div>
                </section>
              ))}

              {artifact.sources?.length ? (
                <section className="archive-section archive-sources" id="archive-sources">
                  <SectionHeading number="07" kicker="SOURCES & NOTES" title="资料来源" subtitle="关于这份档案的说明" />
                  <Reveal>
                    <ul className="source-list">
                      {artifact.sources.map((source, index) => (
                        <li key={source.label}>
                          <span className="source-list__index">{String(index + 1).padStart(2, '0')}</span>
                          <div>
                            <p>{source.label}</p>
                            <span>{source.note}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </section>
              ) : null}
            </div>
          </div>
        </div>
        <ArchiveOutro memoryHref={memoryHref} />
      </div>
    </div>
  );
}

function DetailGrid({
  details,
  onOpenImage,
}: {
  details: NonNullable<Artifact['sections']>[number]['details'];
  onOpenImage: (target: ImageTarget) => void;
}) {
  if (!details?.length) return null;
  return (
    <div className="detail-grid">
      {details.map((detail, index) => (
        <Reveal key={detail.src} delay={index * 90}>
          <figure className="detail-figure">
            <button
              type="button"
              onClick={() =>
                onOpenImage({
                  src: detail.src,
                  alt: detail.alt,
                  title: detail.title,
                  caption: detail.caption,
                })
              }
              aria-label={`放大查看${detail.title}`}
            >
              <img src={detail.src} alt={detail.alt} loading="lazy" decoding="async" />
              <span className="detail-figure__zoom">
                <Expand size={13} strokeWidth={1.4} />
              </span>
            </button>
            <figcaption>
              <span>{detail.title}</span>
              <p>{detail.caption}</p>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}

function SectionHeading({
  number,
  kicker,
  title,
  subtitle,
}: {
  number: string;
  kicker: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <header className="section-heading">
      <span className="section-heading__number">{number}</span>
      <div className="section-heading__copy">
        <p className="section-heading__kicker">{kicker}</p>
        <h3>{title}</h3>
      </div>
      {subtitle ? <p className="section-heading__subtitle">{subtitle}</p> : null}
    </header>
  );
}

function ArchiveOutro({ memoryHref }: { memoryHref: string }) {
  return (
    <section className="archive-outro">
      <div className="archive-outro__glow" aria-hidden="true" />
      <div className="container archive-outro__inner">
        <p className="eyebrow eyebrow--plain">FROM 5,300 YEARS AGO, TO YOU</p>
        <h2>
          它的故事，已经跨越了五千年。
          <br />
          <span>而你的故事，也值得被珍藏。</span>
        </h2>
        <Link to={memoryHref} className="btn archive-outro__button">
          记录我的故事 <ArrowRight size={16} strokeWidth={1.5} />
        </Link>
      </div>
    </section>
  );
}
