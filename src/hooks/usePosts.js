import { useState, useCallback } from 'react'
import { storage, generateId } from '../utils/storage'

/**
 * Central hook for all post/comment/like CRUD. Keeps a `version` counter
 * so components re-render after a mutation, since the real data lives in
 * localStorage rather than in React state.
 */
export function usePosts() {
  const [, setVersion] = useState(0)
  const bump = useCallback(() => setVersion((v) => v + 1), [])

  // ---------- Posts ----------
  const getAllPosts = useCallback(() => storage.getPosts(), [])

  const getPublicPosts = useCallback(() => {
    return storage
      .getPosts()
      .filter((p) => p.isPublic && !p.isDraft)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }, [])

  const getPostsByAuthor = useCallback((authorId) => {
    return storage
      .getPosts()
      .filter((p) => p.authorId === authorId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }, [])

  const getPublicPostsByAuthor = useCallback((authorId) => {
    return storage
      .getPosts()
      .filter((p) => p.authorId === authorId && p.isPublic && !p.isDraft)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }, [])

  const getPostById = useCallback((postId) => {
    return storage.getPosts().find((p) => p.id === postId) || null
  }, [])

  const createPost = useCallback(
    ({ authorId, description, image, isPublic, isDraft }) => {
      const now = new Date().toISOString()
      const newPost = {
        id: generateId('post'),
        authorId,
        description,
        image: image || null,
        isPublic: !!isPublic,
        isDraft: !!isDraft,
        createdAt: now,
        updatedAt: now,
      }
      storage.setPosts([newPost, ...storage.getPosts()])
      bump()
      return newPost
    },
    [bump]
  )

  const updatePost = useCallback(
    (postId, updates) => {
      const posts = storage.getPosts()
      const next = posts.map((p) =>
        p.id === postId ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
      )
      storage.setPosts(next)
      bump()
    },
    [bump]
  )

  const deletePost = useCallback(
    (postId) => {
      storage.setPosts(storage.getPosts().filter((p) => p.id !== postId))
      storage.setComments(storage.getComments().filter((c) => c.postId !== postId))
      storage.setLikes(storage.getLikes().filter((l) => l.postId !== postId))
      bump()
    },
    [bump]
  )

  const togglePostVisibility = useCallback(
    (postId) => {
      const posts = storage.getPosts()
      const next = posts.map((p) =>
        p.id === postId ? { ...p, isPublic: !p.isPublic, updatedAt: new Date().toISOString() } : p
      )
      storage.setPosts(next)
      bump()
    },
    [bump]
  )

  const publishPost = useCallback(
    (postId) => {
      updatePost(postId, { isDraft: false, isPublic: true })
    },
    [updatePost]
  )

  // ---------- Likes ----------
  const getLikesForPost = useCallback((postId) => {
    return storage.getLikes().filter((l) => l.postId === postId)
  }, [])

  const getLikeCount = useCallback((postId) => {
    return storage.getLikes().filter((l) => l.postId === postId).length
  }, [])

  const isLikedByUser = useCallback((postId, userId) => {
    if (!userId) return false
    return storage.getLikes().some((l) => l.postId === postId && l.userId === userId)
  }, [])

  const toggleLike = useCallback(
    (postId, userId) => {
      const likes = storage.getLikes()
      const existing = likes.find((l) => l.postId === postId && l.userId === userId)
      if (existing) {
        storage.setLikes(likes.filter((l) => l.id !== existing.id))
      } else {
        storage.setLikes([
          ...likes,
          { id: generateId('like'), postId, userId, createdAt: new Date().toISOString() },
        ])
      }
      bump()
    },
    [bump]
  )

  // ---------- Comments ----------
  const getCommentsForPost = useCallback((postId) => {
    return storage
      .getComments()
      .filter((c) => c.postId === postId)
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
  }, [])

  const getCommentCount = useCallback((postId) => {
    return storage.getComments().filter((c) => c.postId === postId).length
  }, [])

  const addComment = useCallback(
    (postId, authorId, text) => {
      const newComment = {
        id: generateId('cmt'),
        postId,
        authorId,
        text,
        createdAt: new Date().toISOString(),
      }
      storage.setComments([...storage.getComments(), newComment])
      bump()
      return newComment
    },
    [bump]
  )

  const deleteComment = useCallback(
    (commentId) => {
      storage.setComments(storage.getComments().filter((c) => c.id !== commentId))
      bump()
    },
    [bump]
  )

  return {
    getAllPosts,
    getPublicPosts,
    getPostsByAuthor,
    getPublicPostsByAuthor,
    getPostById,
    createPost,
    updatePost,
    deletePost,
    togglePostVisibility,
    publishPost,
    getLikesForPost,
    getLikeCount,
    isLikedByUser,
    toggleLike,
    getCommentsForPost,
    getCommentCount,
    addComment,
    deleteComment,
  }
}
