import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { deleteStory, getAllStories } from '../services/storyService';
import { useAuth } from '../context/AuthContext';

export default function StoryList() {
  const [stories, setStories] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    getAllStories()
      .then(setStories)
      .catch((err) => setError(err.message));
  }, []);

  const handleDelete = (id) => {
    if (!window.confirm('Delete this story?')) return;

    deleteStory(id)
      .then(() => {
        setStories((currentStories) => currentStories.filter((story) => (story._id ?? story.id) !== id));
      })
      .catch((err) => setError(err.message));
  };

  return (
    <section className="page-card">
      <div className="page-card__intro">
        <p className="page-card__eyebrow">Your story library</p>
        <h1>Stories</h1>
        <p className="page-card__text">
          {isAuthenticated
            ? 'Welcome back! You are logged in.'
            : 'You are browsing as a guest.'}
        </p>
      </div>

      {error && (
        <p role="alert" className="inline-error">
          {error}
        </p>
      )}

      <ul className="story-list">
        {stories.map((story) => {
          const storyId = story._id ?? story.id;

          return (
            <li key={storyId} className="story-card">
              <button
                type="button"
                className="story-card__body"
                onClick={() => navigate(`/stories/${storyId}`)}
              >
              <div>
                <strong>{story.authorName}</strong>
                <p>{story.content}</p>
              </div>
            </button>

            <div className="story-card__actions">
              <button
                type="button"
                className="story-card__button story-card__button--ghost"
                onClick={(event) => {
                  event.stopPropagation();
                  navigate(`/stories/${storyId}/edit`);
                }}
              >
                Edit
              </button>
              <button
                type="button"
                className="story-card__button"
                onClick={(event) => {
                  event.stopPropagation();
                  handleDelete(storyId);
                }}
              >
                Delete
              </button>
            </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
