import { Button } from '../components/ui/Button';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function NotFoundPage() {
  useDocumentTitle('Page not found');
  return (
    <div className="container state">
      <p className="page-header__eyebrow">404</p>
      <h1>We can't find that page</h1>
      <p>The link may be broken or the page may have moved.</p>
      <Button to="/">Go to the home page</Button>
    </div>
  );
}
