import { Link } from 'react-router-dom';
import { useOrder } from '../../context/OrderContext.jsx';

// Opens the quote page with a service, and optionally one of its sub-services, already selected.
export default function QuoteLink({ service, item = 0, ...props }) {
  const { selectService } = useOrder();
  return <Link to="/quote" onClick={() => selectService(service, item)} {...props} />;
}
