import { bySlug, servicePath, services } from '@/services';
import FlowingMenu from './react-bits/FlowingMenu';

export default function ServiceList({ slugs = services.map(({ slug }) => slug) }: { slugs?: string[] }) {
  return (
    <div className="services" style={{ '--rows': slugs.length } as React.CSSProperties}>
      <FlowingMenu
        items={slugs.map(bySlug).map(({ slug, name, marquee, when }) => ({
          text: name,
          link: servicePath(slug),
          marquee,
          meta: when
        }))}
        align="left"
        intro={false}
        bgColor="transparent"
        borderColor="#5A3DFF"
        marqueeBgColor="#5A3DFF"
        marqueeTextColor="#ffffff"
        ariaLabel="Выбор услуги"
      />
    </div>
  );
}
