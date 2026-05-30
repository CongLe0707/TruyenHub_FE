const API_BASE = 'http://localhost:8080/api';

const getAuthHeaders = (isFormData = false) => {
  const token = localStorage.getItem('token');
  const headers: Record<string, string> = {};
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  if (!isFormData) {
    headers['Content-Type'] = 'application/json; charset=utf-8';
  }
  return headers;
};

export const adminApi = {
  getCategories: async () => {
    const res = await fetch(`${API_BASE}/category/list`);
    return res.json();
  },

  getAuthors: async () => {
    const res = await fetch(`${API_BASE}/author/list`);
    return res.json();
  },

  getStories: async () => {
    const res = await fetch(`${API_BASE}/story/list`);
    return res.json();
  },

  getComics: async () => {
    const res = await fetch(`${API_BASE}/comic/list`);
    return res.json();
  },

  createCategory: async (name: string, description: string) => {
    const res = await fetch(`${API_BASE}/category/create`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ data: { name, description } })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
    return res.json();
  },

  editCategory: async (id: string, name: string, description: string) => {
    const res = await fetch(`${API_BASE}/category/edit`, {
      method: 'POST', // CategoryController uses POST for /edit
      headers: getAuthHeaders(),
      body: JSON.stringify({ data: { id, name, description } })
    });
    return res.json();
  },

  deleteCategory: async (id: string) => {
    const res = await fetch(`${API_BASE}/category/delete/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return res.json();
  },

  createAuthor: async (name: string, bio: string) => {
    const res = await fetch(`${API_BASE}/author/create`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ data: { name, bio } })
    });
    return res.json();
  },

  createStory: async (title: string, description: string, coverImage: File, categoryName: string, authorName: string) => {
    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('coverImage', coverImage);
    formData.append('categoryName', categoryName);
    formData.append('authorName', authorName);

    const res = await fetch(`${API_BASE}/story/create`, {
      method: 'POST',
      headers: getAuthHeaders(true),
      body: formData
    });
    return res.json();
  },

  editStory: async (id: string, title: string, description: string, coverImage: string, categoryName: string, authorName: string) => {
    const res = await fetch(`${API_BASE}/story/edit`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({
        data: { id, title, description, coverImage, categoryName, authorName }
      })
    });
    return res.json();
  },

  deleteStory: async (id: string) => {
    const res = await fetch(`${API_BASE}/story/delete/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return res.json();
  },

  createComic: async (title: string, description: string, categoryName: string, authorName: string, coverImage: File) => {
    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('categoryName', categoryName);
    formData.append('authorName', authorName);
    formData.append('coverImage', coverImage);

    const res = await fetch(`${API_BASE}/comic/create`, {
      method: 'POST',
      headers: getAuthHeaders(true),
      body: formData
    });
    return res.json();
  },

  editComic: async (id: string, title: string, description: string, categoryName: string, authorName: string, coverImage?: File) => {
    const formData = new FormData();
    formData.append('id', id);
    formData.append('title', title);
    formData.append('description', description);
    formData.append('categoryName', categoryName);
    formData.append('authorName', authorName);
    if (coverImage) {
      formData.append('coverImage', coverImage);
    }

    const res = await fetch(`${API_BASE}/comic/edit`, {
      method: 'PUT',
      headers: getAuthHeaders(true),
      body: formData
    });
    return res.json();
  },

  deleteComic: async (id: string) => {
    const res = await fetch(`${API_BASE}/comic/delete/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return res.json();
  },

  createComicChapter: async (comicName: string, chapterNumber: string, title: string, images: FileList | File[]) => {
    const formData = new FormData();
    formData.append('comicName', comicName);
    formData.append('chapterNumber', chapterNumber);
    formData.append('title', title);
    Array.from(images).forEach(file => formData.append('imageUrls', file));

    const res = await fetch(`${API_BASE}/chapterComic/create`, {
      method: 'POST',
      headers: getAuthHeaders(true),
      body: formData
    });
    return res.json();
  },

  createStoryChapter: async (storyName: string, chapterNumber: string, title: string, content: string) => {
    const res = await fetch(`${API_BASE}/chapter/create`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({
        data: { storyName, chapterNumber: parseInt(chapterNumber, 10), title, content }
      })
    });
    return res.json();
  }
};
