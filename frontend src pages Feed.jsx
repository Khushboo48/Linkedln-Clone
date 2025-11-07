import React, {useEffect, useState} from 'react'
import { getPosts } from '../api'
import CreatePost from '../components/CreatePost'

export default function Feed(){
  const [posts, setPosts] = useState([]);

  async function load() {
    const data = await getPosts();
    setPosts(data);
  }

  useEffect(()=>{ load() }, []);

  return (
    <div style={{maxWidth:800, margin:'auto'}}>
      <h2>Feed</h2>
      <CreatePost onPosted={load} />
      {posts.map(p => (
        <div key={p._id} style={{border:'1px solid #eee', padding:10, marginBottom:10}}>
          <div style={{fontWeight:600}}>{p.userName}</div>
          <div style={{fontSize:12, color:'#666'}}>{new Date(p.createdAt).toLocaleString()}</div>
          <div style={{marginTop:8}}>{p.text}</div>
        </div>
      ))}
    </div>
  );
}
