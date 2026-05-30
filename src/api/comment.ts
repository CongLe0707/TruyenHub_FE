export const commentApi = {
  getStoryComments: async (storyId: string) => {
    const res = await fetch(`http://localhost:8080/api/comment/story/${storyId}`);
    return res.json();
  },

  getComicComments: async (comicId: string) => {
    const res = await fetch(`http://localhost:8080/api/comment/comic/${comicId}`);
    return res.json();
  },

  addStoryComment: async (storyId: string, content: string, parentId?: string) => {
    const token = localStorage.getItem('token');
    if (!token) throw new Error("Chưa đăng nhập");
    const res = await fetch(`http://localhost:8080/api/comment/story`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        data: { targetId: storyId, content, parentId }
      })
    });
    return res.json();
  },

  addComicComment: async (comicId: string, content: string, parentId?: string) => {
    const token = localStorage.getItem('token');
    if (!token) throw new Error("Chưa đăng nhập");
    const res = await fetch(`http://localhost:8080/api/comment/comic`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        data: { targetId: comicId, content, parentId }
      })
    });
    return res.json();
  }
};
