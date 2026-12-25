import ComingSoon from '../../components/common/ComingSoon.jsx';
import PageBanner from '../../components/common/PageBanner.jsx';

export default function Portfolio() {
  return (
    <>
      <PageBanner
        title={<>Our <em>Portfolio</em></>}
        subtitle="Banners, hoardings, sign boards and prints we have made."
        image="banners-header"
      />
      <ComingSoon />
    </>
  );
}
