import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import StoryForm from '../StoryForm';

describe('StoryForm', () => {
  test('renders initial values and submits the entered story data', async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn();

    render(
      <StoryForm
        title="Create a story"
        introText="Share a new idea"
        buttonLabel="Add Story"
        initialValues={{ authorName: 'Ada', content: 'A beautiful story' }}
        onSubmit={handleSubmit}
      />
    );

    expect(screen.getByDisplayValue('Ada')).toBeInTheDocument();
    expect(screen.getByDisplayValue('A beautiful story')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /add story/i }));

    expect(handleSubmit).toHaveBeenCalledWith({ authorName: 'Ada', content: 'A beautiful story' });
  });
});
