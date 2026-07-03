import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import * as storyService from '../../services/storyService';
import AddStory from '../AddStory';

describe('AddStory', () => {
  beforeEach(() => {
    vi.spyOn(storyService, 'createStory').mockResolvedValue({ _id: '1', authorName: 'Alice', content: 'A story' });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  test('renders form fields and submit button', () => {
    render(
      <MemoryRouter>
        <AddStory />
      </MemoryRouter>
    );

    expect(screen.getByLabelText(/author name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/content/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /add story/i })).toBeInTheDocument();
  });
});
