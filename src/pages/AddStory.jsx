import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StoryForm from '../components/StoryForm';
import { createStory } from '../services/storyService';

export default function AddStory() {
  const navigate = useNavigate();
  const [error, setError] = useState(null);

  const handleSubmit = ({ authorName, content }) => {
    if (!authorName.trim() || !content.trim()) {
      setError('Please fill in all fields.');
      return;
    }

    createStory({ authorName, content })
      .then(() => navigate('/stories'))
      .catch((err) => setError(err.message));
  };

  return (
    <StoryForm
      title="Create a new story"
      introText="Share your ideas in a polished format and keep your stories collection growing."
      buttonLabel="Add Story"
      onSubmit={handleSubmit}
      submitError={error}
    />
  );
}
