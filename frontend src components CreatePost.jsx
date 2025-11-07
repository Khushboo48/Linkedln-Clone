import React, { useState } from 'react'
import { createPost } from '../api'

export default function CreatePost({ onPosted }) {
  const [text, setText] = useState('');
  const token = localStorage.getItem('token');

  async function submit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    const res = await createPost(text, token);
    if (res._id) {
      setText('');
      if (onPosted) onPosted();
    } else {
      alert(res.message || 'Failed to create post');
    }
  }

  return (
    <form onSubmit={submit} style={{marginBottom:20}}>
      <textarea value={text} onChange={e=>setText(e.target.value)} placeholder="What's on your mind?" rows="3" style={{width:'100%'}}/>
      <button type="submit">Post</button>
    </form>
  );
}
