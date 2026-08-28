import React, { useState, useEffect } from 'react';

interface LocalComment {
  id: string;
  author: string;
  text: string;
  time: string;
  likes: number;
  badge?: string;
}

export const DisqusSection: React.FC = () => {
  const [comments, setComments] = useState<LocalComment[]>([
    {
      id: '1',
      author: 'Marcus Tan',
      text: 'Just completed my MSR calculation for a 4-room in Bishan. PropTrust estimate was spot on with the bank in-principle approval!',
      time: '2 hours ago',
      likes: 14,
      badge: 'Verified Buyer',
    },
    {
      id: '2',
      author: 'Elena Wong',
      text: 'Anyone know how long HDB takes to review the OTP copy submission after OTP grant in 2024?',
      time: '5 hours ago',
      likes: 8,
      badge: 'First-Timer',
    },
    {
      id: '3',
      author: 'David Chen',
      text: 'Bishan St 22 is super convenient. Catholic High is 4 mins walk and Junction 8 is right around the corner.',
      time: '1 day ago',
      likes: 22,
      badge: 'Resident',
    },
  ]);
  const [authorName, setAuthorName] = useState('');
  const [commentText, setCommentText] = useState('');

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    const newC: LocalComment = {
      id: String(Date.now()),
      author: authorName.trim() || 'HDB Buyer',
      text: commentText.trim(),
      time: 'Just now',
      likes: 1,
      badge: 'New Member',
    };

    setComments([newC, ...comments]);
    setCommentText('');
  };

  const handleLike = (id: string) => {
    setComments((prev) =>
      prev.map((c) => (c.id === id ? { ...c, likes: c.likes + 1 } : c))
    );
  };

  return (
    <section className="bg-surface-container-lowest rounded-2xl p-5 md:p-6 border border-outline-variant/30 shadow-xs space-y-4">
      <div className="flex items-center justify-between border-b border-surface-variant pb-3">
        <h3 className="font-bold text-base md:text-lg text-primary flex items-center gap-2">
          <span className="material-symbols-outlined text-[22px]">forum</span>
          Community Discussion & Advice
        </h3>
        <span className="font-mono text-[11px] text-on-surface-variant font-semibold bg-surface-container-high px-2.5 py-0.5 rounded-full">
          {comments.length} Comments
        </span>
      </div>

      {/* Native Discussion Section (Active and Fallback) */}
      <div className="space-y-4 pt-2">
        <form onSubmit={handleAddComment} className="space-y-2.5 bg-surface-container-low p-3.5 rounded-xl">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Your name (optional)"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              className="bg-surface border border-outline-variant/40 rounded-lg px-3 py-1.5 text-xs text-on-surface outline-none focus:border-primary w-1/3"
            />
            <input
              type="text"
              placeholder="Share advice, feedback, or ask a question..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="bg-surface border border-outline-variant/40 rounded-lg px-3 py-1.5 text-xs text-on-surface outline-none focus:border-primary flex-1"
            />
            <button
              type="submit"
              className="bg-primary text-on-primary font-bold text-xs px-4 py-1.5 rounded-lg hover:bg-primary/90 transition-colors cursor-pointer shrink-0"
            >
              Post
            </button>
          </div>
        </form>

        <div className="space-y-3">
          {comments.map((comment) => (
            <div
              key={comment.id}
              className="p-3.5 bg-surface-container-low rounded-xl space-y-1.5 border border-outline-variant/20"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-xs text-on-surface">{comment.author}</span>
                  {comment.badge && (
                    <span className="bg-primary-container text-on-primary-container font-mono text-[9px] font-bold px-1.5 py-0.2 rounded">
                      {comment.badge}
                    </span>
                  )}
                </div>
                <span className="font-mono text-[10px] text-outline">{comment.time}</span>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">{comment.text}</p>
              <div className="flex items-center justify-end pt-1">
                <button
                  onClick={() => handleLike(comment.id)}
                  className="flex items-center gap-1 text-[11px] text-on-surface-variant hover:text-primary transition-colors cursor-pointer font-mono"
                >
                  <span className="material-symbols-outlined text-[14px]">thumb_up</span>
                  <span>{comment.likes}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
