import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getStoryById, deleteStory } from '../services/storyService';

export default function StoryDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [story, setStory] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    getStoryById(id)
      .then(setStory)
      .catch((err) => setError(err.message));
  }, [id]);

  const handleDelete = () => {
    if (!window.confirm('Delete this story?')) return;

    deleteStory(id)
      .then(() => navigate('/stories'))
      .catch((err) => setError(err.message));
  };

  return (
    <main>
      {error && <p role="alert" className="inline-error">{error}</p>}
      {story && (
        <>
          <h1>{story.authorName}</h1>
          <p>{story.content}</p>
          <button onClick={() => navigate(`/stories/${id}/edit`)}>Edit</button>
          <button onClick={handleDelete}>Delete</button>
        </>
      )}
    </main>
  );
}
