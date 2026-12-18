import { SectionIntro } from '../components/site';

export default function NotFound() {
  return (
    <SectionIntro title="Page not found" description="This address doesn’t lead to a page on RK Technology." className="not-found">
      <a className="button button-primary" href="/">Back to home</a>
      <a className="button button-outline" href="/services">Browse services <i className="arrow" aria-hidden="true" /></a>
    </SectionIntro>
  );
}
