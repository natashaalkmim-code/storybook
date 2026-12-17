import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { SECTIONS, getSectionIndex } from '../data/sections';
import { PAGE_COMPONENTS } from '../pages';

export default function StorybookScene() {
  const { sectionId } = useParams();
  const navigate = useNavigate();
  const active = getSectionIndex(sectionId) >= 0 ? sectionId : null;
  const [opening, setOpening] = useState(false);
  useEffect(() => {
    setOpening(false);
    if (!active) return undefined;
    const frame = requestAnimationFrame(() => setOpening(true));
    return () => cancelAnimationFrame(frame);
  }, [active]);
  useEffect(() => {
    const escape = (event) => { if (event.key === 'Escape' && active) navigate('/'); };
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, [active, navigate]);
  return (
    <main className={`storybook-scene storybook-files${active ? ' storybook-files--active' : ''}${opening ? ' storybook-files--open' : ''}`}>
      <img
        className="storybook-scene__background"
        src="/assets/background/storybook-background.png"
        alt=""
        aria-hidden="true"
        draggable="false"
      />
      <div className="storybook-intro" aria-hidden={Boolean(active)}>
        <h1>Translating between what<br />people make and how the<br />world understands it.</h1>
        <p>Your story, ready for its next chapter.<br />Every meaningful project deserves to be understood.<br />A communication system you can grow with.</p>
      </div>
      <div className="storybook-folder-stack" role="navigation" aria-label="Storybook Studio">
        {SECTIONS.map((section, index) => {
          const Page = PAGE_COMPONENTS[section.id];
          const selected = active === section.id;
          return <div className={`storybook-folder storybook-folder--${section.id}${selected ? ' is-selected' : ''}`} style={{ '--folder-index': index }} key={section.id}>
            <button className="storybook-folder__tab" type="button" onClick={() => navigate(selected ? '/' : `/${section.id}`)} aria-expanded={selected} aria-controls={`folder-content-${section.id}`}>{section.label}</button>
            <div className="storybook-folder__face" aria-hidden="true" />
            {selected && <div className="storybook-folder__page" id={`folder-content-${section.id}`}>
              <button className="storybook-folder__close" type="button" onClick={() => navigate('/')} aria-label={`Close ${section.label}`}>×</button>
              <Page />
            </div>}
          </div>;
        })}
      </div>
    </main>
  );
}
