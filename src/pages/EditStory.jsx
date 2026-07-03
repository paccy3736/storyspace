import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import StoryForm from '../components/StoryForm';
import { getStoryById, updateStory } from '../services/storyService';

export default function EditStory() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formValues, setFormValues] = useState({ authorName: '', content: '' });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStoryById(id)
      .then((story) => {
        setFormValues({
          authorName: story.authorName ?? '',
          content: story.content ?? '',
        });
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = ({ authorName, content }) => {
    if (!authorName.trim() || !content.trim()) {
      setError('Please fill in all fields.');
      return;
    }

    updateStory(id, { authorName, content })
      .then(() => navigate(`/stories/${id}`))
      .catch((err) => setError(err.message));
  };

  if (loading) {
    return (
      <section className="page-card">
        <p className="page-card__text">Loading story...</p>
      </section>
    );
  }

  return (
    <StoryForm
      title="Update an existing story"
      introText="Refine your content and save the latest version."
      buttonLabel="Save Changes"
      initialValues={formValues}
      onSubmit={handleSubmit}
      submitError={error}
      isLoading={loading}
    />
  );
}
