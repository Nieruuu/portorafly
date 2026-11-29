import { siPython, siDocker } from 'simple-icons';
import phoenixMark from '../../assets/projects/phoenix-space-mark.webp';

export function ProjectMotionAccent({ projectId }: { projectId: string }) {
  switch (projectId) {
    case 'revishit':
      return <div className="scene-accent review-sheet" aria-hidden="true">
        <i /><i /><i /><b className="review-seal"><span /></b>
      </div>;
    case 'taxation-map':
      return <div className="scene-accent survey-plot" aria-hidden="true">
        <i className="survey-field" /><i className="survey-pin" />
      </div>;
    case 'automation':
      return <div className="scene-accent deploy-track" aria-hidden="true">
        <i className="deploy-wire" />
        {[siPython, siDocker].map(icon => <span className="deploy-node" key={icon.slug}>
          <svg viewBox="0 0 24 24" fill="currentColor"><path d={icon.path} /></svg>
        </span>)}
        <span className="deploy-node deploy-done">✓</span>
      </div>;
    case 'blog':
      return <div className="scene-accent editor-page" aria-hidden="true">
        <b>Aa</b><i /><i /><i />
      </div>;
    case 'genz-genshin-guide':
      return <div className="scene-accent guide-compass" aria-hidden="true">
        <i className="guide-needle" />
        <span>TEYVAT</span>
      </div>;
    case 'phoenix-space':
      return <div className="scene-accent phoenix-emblem" aria-hidden="true">
        <img src={phoenixMark} alt="" />
        <i />
      </div>;
    case 'codachop-ui':
      return <div className="scene-accent topup-crystal" aria-hidden="true">
        <svg viewBox="0 0 48 48" fill="none">
          <path d="M12 5h24l10 13-22 26L2 18 12 5Z" fill="#62DFFF" />
          <path d="M12 5 7 18h17L20 5h-8Z" fill="#C7F5FF" />
          <path d="M20 5 24 18h17L36 5H20Z" fill="#8973FF" />
          <path d="M7 18 24 44V18H7Z" fill="#38A7FF" />
          <path d="M24 18v26l17-26H24Z" fill="#6749DE" />
        </svg>
        <i />
      </div>;
    default:
      return null;
  }
}
