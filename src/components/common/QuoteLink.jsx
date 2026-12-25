import { Link } from 'react-router-dom';
import { useOrder } from '../../context/OrderContext.jsx';

// Opens the quote page with a service already selected.
export default function QuoteLink({ service, ...props }) {
  const { selectService } = useOrder();
  return <Link to="/quote" onClick={() => selectService(service)} {...props} />;
}
