const API_BASE_URL = 'http://localhost:8080/api/story';

export const storyApi = {
  getList: async () => {
    const response = await fetch(`${API_BASE_URL}/list`);
    return response.json();
  },
  getDetail: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/detail/${id}`);
    return response.json();
  },
  getChapterDetail: async (chapterId: string) => {
    // Note: story chapters use a different controller
    const response = await fetch(`http://localhost:8080/api/chapter/detail/${chapterId}`);
    return response.json();
  },
  rateStory: async (targetId: string, rating: number) => {
    const token = localStorage.getItem('token');
    const response = await fetch('http://localhost:8080/api/rating/story', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
      },
      body: JSON.stringify({ data: { targetId, rating } })
    });
    return response.json();
  },
  getUserRating: async (storyId: string) => {
    const token = localStorage.getItem('token');
    if (!token) return null;
    try {
      const response = await fetch(`http://localhost:8080/api/rating/story/${storyId}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const res = await response.json();
      return res.resultStatus === '0000' ? res.data : null;
    } catch { return null; }
  }
};
