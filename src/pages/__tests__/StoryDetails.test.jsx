import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import * as storyService from '../../services/storyService';
import StoryDetails from '../StoryDetails';

describe('StoryDetails', () => {
  const story = { _id: '1', authorName: 'Alice', content: 'A story' };

  beforeEach(() => {
    vi.spyOn(storyService, 'getStoryById').mockResolvedValue(story);
    vi.spyOn(storyService, 'deleteStory').mockResolvedValue();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  test('renders story details and buttons', async () => {
    render(
      <MemoryRouter initialEntries={['/stories/1']}>
        <Routes>
          <Route path="/stories/:id" element={<StoryDetails />} />
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /alice/i })).toBeInTheDocument();
      expect(screen.getByText(/a story/i)).toBeInTheDocument();
    });

    expect(screen.getByRole('button', { name: /edit/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /delete/i })).toBeInTheDocument();
  });
});
