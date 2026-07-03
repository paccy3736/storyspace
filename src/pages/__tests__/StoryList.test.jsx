import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import * as storyService from '../../services/storyService';
import StoryList from '../StoryList';

describe('StoryList', () => {
  const mockStories = [
    { _id: '1', authorName: 'Alice', content: 'A story' },
    { _id: '2', authorName: 'Bob', content: 'Another story' },
  ];

  beforeEach(() => {
    vi.spyOn(storyService, 'getAllStories').mockResolvedValue(mockStories);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  test('renders stories and allows deleting a story', async () => {
    const user = userEvent.setup();
    const deleteSpy = vi.spyOn(storyService, 'deleteStory').mockResolvedValue();
    window.confirm = vi.fn(() => true);

    render(
      <MemoryRouter>
        <StoryList />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/^alice$/i)).toBeInTheDocument();
      expect(screen.getByText(/^a story$/i)).toBeInTheDocument();
    });

    await user.click(screen.getAllByRole('button', { name: /delete/i })[0]);

    await waitFor(() => {
      expect(screen.queryByText(/^alice$/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/^a story$/i)).not.toBeInTheDocument();
    });

    expect(deleteSpy).toHaveBeenCalledWith('1');
  });
});
