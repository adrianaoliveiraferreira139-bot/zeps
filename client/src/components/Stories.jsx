import { useState, useEffect } from 'react'
import './Stories.css'

export default function Stories({ currentUser, onBack }) {
  const [stories, setStories] = useState([])
  const [showPostForm, setShowPostForm] = useState(false)
  const [postCaption, setPostCaption] = useState('')
  const [postMediaUrl, setPostMediaUrl] = useState(null)
  const [postMediaType, setPostMediaType] = useState(null)
  const [previewUrl, setPreviewUrl] = useState(null)

  // Carregar stories do localStorage
  useEffect(() => {
    const savedStories = localStorage.getItem('stories')
    if (savedStories) {
      setStories(JSON.parse(savedStories))
    }
  }, [])

  const handleMediaUpload = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const url = event.target?.result
        setPostMediaUrl(url)
        setPreviewUrl(url)
        setPostMediaType(file.type.startsWith('video') ? 'video' : 'image')
      }
      reader.readAsDataURL(file)
    }
  }

  const handleCreatePost = () => {
    if (!postCaption.trim() && !postMediaUrl) {
      return
    }

    const newPost = {
      id: Date.now(),
      userId: currentUser?.id,
      userName: currentUser?.name,
      userAvatar: currentUser?.avatar,
      userPhoto: currentUser?.photoUrl,
      mediaUrl: postMediaUrl,
      mediaType: postMediaType,
      caption: postCaption,
      timestamp: new Date().toLocaleString('pt-BR'),
      likes: 0,
      comments: []
    }

    const updatedStories = [newPost, ...stories]
    setStories(updatedStories)
    localStorage.setItem('stories', JSON.stringify(updatedStories))

    setPostCaption('')
    setPostMediaUrl(null)
    setPostMediaType(null)
    setPreviewUrl(null)
    setShowPostForm(false)
  }

  const handleLikePost = (postId) => {
    const updatedStories = stories.map(post => {
      if (post.id === postId) {
        return { ...post, likes: post.likes + 1 }
      }
      return post
    })
    setStories(updatedStories)
    localStorage.setItem('stories', JSON.stringify(updatedStories))
  }

  const handleDeletePost = (postId) => {
    const updatedStories = stories.filter(post => post.id !== postId)
    setStories(updatedStories)
    localStorage.setItem('stories', JSON.stringify(updatedStories))
  }

  return (
    <div className="stories-container">
      <div className="stories-header">
        <button className="back-btn" onClick={onBack}>← Voltar</button>
        <h1>📸 Posts</h1>
        <button className="create-post-btn" onClick={() => setShowPostForm(!showPostForm)}>
          ➕ Novo Post
        </button>
      </div>

      {showPostForm && (
        <div className="post-form-modal">
          <div className="post-form">
            <h2>Criar Novo Post</h2>
            
            <div className="form-group">
              <label>Mídia</label>
              <div className="photo-upload-area">
                {previewUrl ? (
                  <div className="photo-preview">
                    {postMediaType === 'video' ? (
                      <video src={previewUrl} controls playsInline className="media-preview" />
                    ) : (
                      <img src={previewUrl} alt="Preview" className="media-preview" />
                    )}
                    <button 
                      className="remove-photo-btn"
                      onClick={() => {
                        setPostMediaUrl(null)
                        setPostMediaType(null)
                        setPreviewUrl(null)
                      }}
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <label className="upload-trigger">
                    <div className="upload-icon">
                      <svg viewBox="0 0 24 24" className="svg-icon" aria-hidden="true">
                        <path d="M5 7h3l2-2h4l2 2h3a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V9a2 2 0 012-2z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        <circle cx="12" cy="13" r="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
                      </svg>
                    </div>
                    <p>Clique para adicionar foto ou vídeo</p>
                    <input 
                      type="file" 
                      accept="image/*,video/*" 
                      onChange={handleMediaUpload}
                      style={{ display: 'none' }}
                    />
                  </label>
                )}
              </div>
            </div>

            <div className="form-group">
              <label>Descrição (legenda)</label>
              <textarea
                value={postCaption}
                onChange={(e) => setPostCaption(e.target.value)}
                placeholder="Escreva um texto, compartilhe uma foto ou vídeo..."
                maxLength="300"
                rows="4"
              />
              <span className="char-count">{postCaption.length}/300</span>
            </div>

            <div className="form-actions">
              <button 
                className="post-btn"
                onClick={handleCreatePost}
                disabled={!postCaption.trim() && !postMediaUrl}
              >
                Compartilhar Post
              </button>
              <button 
                className="cancel-btn"
                onClick={() => {
                  setShowPostForm(false)
                  setPostCaption('')
                  setPostMediaUrl(null)
                  setPostMediaType(null)
                  setPreviewUrl(null)
                }}
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="stories-feed">
        {stories.length === 0 ? (
          <div className="empty-feed">
            <p>📭 Nenhum post ainda</p>
            <p className="hint">Clique em ➕ Novo Post para compartilhar uma foto!</p>
          </div>
        ) : (
          stories.map(post => (
            <div key={post.id} className="story-card">
              <div className="story-header">
                <div className="user-info">
                  {post.userPhoto ? (
                    <img src={post.userPhoto} alt={post.userName} className="user-photo-small" />
                  ) : (
                    <span className="user-avatar-small">{post.userAvatar}</span>
                  )}
                  <div>
                    <p className="user-name">{post.userName}</p>
                    <span className="timestamp">{post.timestamp}</span>
                  </div>
                </div>
                {post.userId === currentUser?.id && (
                  <button 
                    className="delete-btn"
                    onClick={() => handleDeletePost(post.id)}
                  >
                    🗑️
                  </button>
                )}
              </div>

              <img src={post.image} alt="Post" className="post-image" />

              {post.caption && (
                <p className="post-caption">{post.caption}</p>
              )}

              <div className="story-actions">
                <button 
                  className="like-btn"
                  onClick={() => handleLikePost(post.id)}
                >
                  ❤️ {post.likes > 0 && `${post.likes}`}
                </button>
                <span className="comments-count">
                  💬 {post.comments?.length || 0}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
