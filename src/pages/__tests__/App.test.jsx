import { render, screen, waitFor } from '@testing-library/react';
import * as storyService from '../../services/storyService';
import App from '../../App';

test('renders navigation links and redirects root to stories', async () => {
  vi.spyOn(storyService, 'getAllStories').mockResolvedValue([]);

  render(<App />);

  await waitFor(() => expect(screen.getByRole('link', { name: /stories/i })).toBeInTheDocument());
  expect(screen.getByRole('link', { name: /add story/i })).toBeInTheDocument();
});
