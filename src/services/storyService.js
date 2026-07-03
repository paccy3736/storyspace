import axios from 'axios';

const BASE_URL = '/api/stories';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const normalizeStory = (story = {}) => ({
  ...story,
  _id: story._id ?? story.id ?? '',
  id: story.id ?? story._id ?? '',
});

const buildStoryPayload = (data = {}) => ({
  authorName: typeof data.authorName === 'string' ? data.authorName.trim() : '',
  content: typeof data.content === 'string' ? data.content.trim() : '',
});

const request = async ({ method, url, data } = {}) => {
  const response = await api.request({ method, url, data });
  return response.data;
};

export const getAllStories = async () => {
  const stories = await request({ method: 'get', url: '' });
  return (stories || []).map(normalizeStory);
};

export const getStoryById = async (id) =>
  normalizeStory(await request({ method: 'get', url: `/${id}` }));

export const createStory = async (data) =>
  normalizeStory(await request({ method: 'post', url: '', data: buildStoryPayload(data) }));

export const updateStory = async (id, data) =>
  normalizeStory(await request({ method: 'put', url: `/${id}`, data: buildStoryPayload(data) }));

export const deleteStory = async (id) => request({ method: 'delete', url: `/${id}` });
