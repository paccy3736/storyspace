import { useEffect, useState } from 'react';

export default function StoryForm({
  title,
  introText,
  buttonLabel,
  initialValues = {},
  onSubmit,
  submitError = null,
  isLoading = false,
}) {
  const [formValues, setFormValues] = useState({
    authorName: initialValues.authorName ?? '',
    content: initialValues.content ?? '',
  });

  useEffect(() => {
    setFormValues({
      authorName: initialValues.authorName ?? '',
      content: initialValues.content ?? '',
    });
  }, [initialValues.authorName, initialValues.content]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit?.(formValues);
  };

  return (
    <section className="page-card">
      <div className="page-card__intro">
        <p className="page-card__eyebrow">{title}</p>
        <h1>{title}</h1>
        <p className="page-card__text">{introText}</p>
      </div>

      {submitError && (
        <p role="alert" className="inline-error">
          {submitError}
        </p>
      )}

      <form className="story-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="authorName">Author Name</label>
          <input
            id="authorName"
            name="authorName"
            value={formValues.authorName}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="content">Story Content</label>
          <textarea
            id="content"
            name="content"
            value={formValues.content}
            onChange={handleChange}
            rows="8"
            placeholder="Write your story here..."
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="primary-btn" disabled={isLoading}>
            {isLoading ? 'Saving...' : buttonLabel}
          </button>
        </div>
      </form>
    </section>
  );
}
