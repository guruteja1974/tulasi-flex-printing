import ComingSoon from '../../components/common/ComingSoon.jsx';
import PageBanner from '../../components/common/PageBanner.jsx';

export default function BusinessFlow() {
  return (
    <>
      <PageBanner
        title={<>Business <em>Flow</em></>}
        subtitle="How your order moves from idea to print."
        image="services-banner"
      />
      <ComingSoon />
    </>
  );
}
