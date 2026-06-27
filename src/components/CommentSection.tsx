import React, { useState, useEffect } from 'react';
import { commentApi } from '../api/comment';
import { MessageSquare, Reply, User, Loader2, Send } from 'lucide-react';

interface CommentType {
  id: string;
  content: string;
  userName: string;
  userAvatar: string | null;
  createdAt: string;
  replies: CommentType[];
}

const flattenReplies = (replies: CommentType[]): CommentType[] => {
  return replies.reduce((acc, curr) => {
    return [...acc, curr, ...flattenReplies(curr.replies || [])];
  }, [] as CommentType[]);
};

interface CommentSectionProps {
  targetId: string;
  type: 'story' | 'comic';
}

export const CommentSection: React.FC<CommentSectionProps> = ({ targetId, type }) => {
  const [userName, setUserName] = useState<string | null>(null);
  const [comments, setComments] = useState<CommentType[]>([]);
  const [loading, setLoading] = useState(true);
  const [content, setContent] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showAllComments, setShowAllComments] = useState(false);
  const [expandedReplies, setExpandedReplies] = useState<Record<string, boolean>>({});

  const fetchComments = async () => {
    try {
      const res = type === 'story' 
        ? await commentApi.getStoryComments(targetId)
        : await commentApi.getComicComments(targetId);
      if (res.resultStatus === '0000') {
        setComments(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setUserName(localStorage.getItem('userName'));
    fetchComments();
  }, [targetId]);

  const handleSubmit = async (parentId?: string) => {
    if (!userName) {
      alert("Vui lòng đăng nhập để bình luận!");
      return;
    }
    
    const text = parentId ? replyContent : content;
    if (!text.trim()) return;

    setSubmitting(true);
    try {
      if (type === 'story') {
        await commentApi.addStoryComment(targetId, text, parentId);
      } else {
        await commentApi.addComicComment(targetId, text, parentId);
      }
      setContent('');
      setReplyContent('');
      setReplyingTo(null);
      await fetchComments();
    } catch (err) {
      alert("Lỗi khi gửi bình luận.");
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('vi-VN') + ' ' + d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  };

  const renderComment = (cmt: CommentType) => {
    const flatReplies = flattenReplies(cmt.replies || []);
    
    return (
      <div key={cmt.id} className="flex gap-3 mt-4">
        <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700">
          <User className="w-5 h-5 text-slate-400" />
        </div>
        <div className="flex-1">
          {/* Root Comment Box */}
          <div className="bg-slate-900/50 p-3 md:p-4 rounded-2xl border border-white/5">
            <div className="flex justify-between items-start mb-1">
              <span className="font-bold text-violet-400">{cmt.userName}</span>
              <span className="text-xs text-slate-500">{formatDate(cmt.createdAt)}</span>
            </div>
            <p className="text-slate-300 text-sm whitespace-pre-wrap">{cmt.content}</p>
          </div>
          
          {/* Root Comment Action */}
          <div className="flex items-center gap-4 mt-2 ml-2">
            <button 
              onClick={() => {
                setReplyingTo(replyingTo === cmt.id ? null : cmt.id);
                setReplyContent(`@${cmt.userName} `);
              }}
              className="text-xs font-medium text-slate-400 hover:text-violet-400 flex items-center gap-1 transition-colors"
            >
              <Reply className="w-3 h-3" /> Trả lời
            </button>
          </div>

          {/* Root Comment Reply Input */}
          {replyingTo === cmt.id && (
            <div className="mt-3 flex gap-2">
              <input
                autoFocus
                type="text"
                value={replyContent}
                onChange={e => setReplyContent(e.target.value)}
                placeholder="Viết câu trả lời..."
                className="flex-1 bg-slate-900 border border-slate-700 rounded-full px-4 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit(cmt.id)}
              />
              <button 
                onClick={() => handleSubmit(cmt.id)}
                disabled={submitting}
                className="bg-violet-600 hover:bg-violet-500 w-9 h-9 rounded-full flex items-center justify-center text-white disabled:opacity-50 transition-colors shrink-0"
              >
                {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4 -ml-0.5" />}
              </button>
            </div>
          )}

          {/* Flattened Replies - Indented ONLY ONCE */}
          {flatReplies.length > 0 && (
            <div className="mt-4 ml-4 md:ml-8 border-l-2 border-slate-800 pl-4 space-y-4">
              {(expandedReplies[cmt.id] ? flatReplies : flatReplies.slice(-3)).map(reply => (
                <div key={reply.id} className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700">
                    <User className="w-4 h-4 text-slate-400" />
                  </div>
                  <div className="flex-1">
                    <div className="bg-slate-900/50 p-3 rounded-2xl border border-white/5">
                      <div className="flex justify-between items-start mb-1">
                        <span className="font-bold text-violet-400 text-sm">{reply.userName}</span>
                        <span className="text-[10px] text-slate-500">{formatDate(reply.createdAt)}</span>
                      </div>
                      <p className="text-slate-300 text-sm whitespace-pre-wrap">{reply.content}</p>
                    </div>
                    
                    <div className="flex items-center gap-4 mt-1 ml-2">
                      <button 
                        onClick={() => {
                          setReplyingTo(replyingTo === reply.id ? null : reply.id);
                          setReplyContent(`@${reply.userName} `);
                        }}
                        className="text-[11px] font-medium text-slate-400 hover:text-violet-400 flex items-center gap-1 transition-colors"
                      >
                        <Reply className="w-3 h-3" /> Trả lời
                      </button>
                    </div>

                    {replyingTo === reply.id && (
                      <div className="mt-2 flex gap-2">
                        <input
                          autoFocus
                          type="text"
                          value={replyContent}
                          onChange={e => setReplyContent(e.target.value)}
                          placeholder="Viết câu trả lời..."
                          className="flex-1 bg-slate-900 border border-slate-700 rounded-full px-4 py-1.5 text-sm text-white focus:outline-none focus:border-violet-500"
                          onKeyDown={(e) => e.key === 'Enter' && handleSubmit(cmt.id)} 
                        />
                        <button 
                          onClick={() => handleSubmit(cmt.id)} 
                          disabled={submitting}
                          className="bg-violet-600 hover:bg-violet-500 w-8 h-8 rounded-full flex items-center justify-center text-white disabled:opacity-50 transition-colors shrink-0"
                        >
                          {submitting ? <Loader2 className="w-3 h-3 animate-spin" /> : <Send className="w-3 h-3 -ml-0.5" />}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              
              {!expandedReplies[cmt.id] && flatReplies.length > 3 && (
                <button 
                  onClick={() => setExpandedReplies(prev => ({ ...prev, [cmt.id]: true }))}
                  className="text-xs font-medium text-slate-500 hover:text-violet-400 flex items-center gap-1 transition-colors mt-2"
                >
                  <MessageSquare className="w-3 h-3" />
                  Hiển thị thêm {flatReplies.length - 3} câu trả lời cũ...
                </button>
              )}

              {expandedReplies[cmt.id] && flatReplies.length > 3 && (
                <button 
                  onClick={() => setExpandedReplies(prev => ({ ...prev, [cmt.id]: false }))}
                  className="text-xs font-medium text-slate-500 hover:text-violet-400 flex items-center gap-1 transition-colors mt-2"
                >
                  <MessageSquare className="w-3 h-3" />
                  Ẩn bớt câu trả lời
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="mt-12 w-full max-w-4xl mx-auto">
      <div className="flex items-center gap-2 mb-6 border-b border-white/5 pb-4">
        <MessageSquare className="w-6 h-6 text-violet-500" />
        <h2 className="text-2xl font-bold text-white">Bình luận</h2>
      </div>

      {userName ? (
        <div className="flex gap-3 mb-8">
          <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700">
            <User className="w-5 h-5 text-slate-400" />
          </div>
          <div className="flex-1 relative">
            <textarea
              value={content}
              onChange={e => setContent(e.target.value)}
              placeholder="Viết bình luận của bạn..."
              className="w-full bg-slate-900/50 border border-slate-700 rounded-2xl p-4 text-white placeholder:text-slate-500 focus:outline-none focus:border-violet-500 min-h-[100px] resize-none"
            />
            <div className="absolute bottom-3 right-3">
              <button 
                onClick={() => handleSubmit()}
                disabled={submitting || !content.trim()}
                className="bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 disabled:opacity-50 disabled:hover:bg-violet-600 transition-colors shadow-lg"
              >
                {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                Gửi
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 text-center mb-8">
          <p className="text-slate-400 mb-4">Vui lòng đăng nhập để bình luận</p>
          <a href="/auth" className="inline-block bg-violet-600 hover:bg-violet-500 text-white font-bold py-2 px-6 rounded-xl transition-colors">
            Đăng nhập ngay
          </a>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-8">
          <Loader2 className="w-8 h-8 text-violet-500 animate-spin" />
        </div>
      ) : comments.length > 0 ? (
        <div className="space-y-4">
          {(showAllComments ? comments : comments.slice(0, 3)).map(c => renderComment(c))}
          
          {!showAllComments && comments.length > 3 && (
            <button 
              onClick={() => setShowAllComments(true)}
              className="w-full text-center py-3 mt-4 bg-slate-900/50 hover:bg-slate-800 border border-white/5 hover:border-violet-500/30 rounded-xl text-sm font-medium text-slate-400 hover:text-white transition-all flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              Hiển thị thêm {comments.length - 3} bình luận cũ...
            </button>
          )}

          {showAllComments && comments.length > 3 && (
            <button 
              onClick={() => setShowAllComments(false)}
              className="w-full text-center py-3 mt-4 bg-slate-900/50 hover:bg-slate-800 border border-white/5 hover:border-violet-500/30 rounded-xl text-sm font-medium text-slate-400 hover:text-white transition-all flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              Ẩn bớt bình luận
            </button>
          )}
        </div>
      ) : (
        <div className="text-center py-12 text-slate-500">
          Chưa có bình luận nào. Hãy là người đầu tiên!
        </div>
      )}
    </div>
  );
};
