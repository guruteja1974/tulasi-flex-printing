import { PlusIcon, QuestionIcon } from '../../components/common/DetailIcons.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';

// Accordion: opening one question closes the others with the same `name`.
export function FaqList({ faqs, name }) {
  const { t } = useLanguage();
  return (
    <div className="faqs">
      {faqs.map(([question, answer]) => (
        <details key={question[0]} name={name}>
          <summary>{t(question)}<PlusIcon /></summary>
          <p>{t(answer)}</p>
        </details>
      ))}
    </div>
  );
}

export function FaqBox({ faqs }) {
  const { t } = useLanguage();
  return (
    <section className="faqbox">
      <h2><QuestionIcon />{t('Frequently Asked Questions')}</h2>
      <FaqList faqs={faqs} name="faq-side" />
    </section>
  );
}
