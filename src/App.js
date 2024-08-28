import React from 'react';
import FetchFun_Post from './Post/FetchFile_Post.jsx'
import FetchFun_Users from './Users/FetchFile_Users.jsx'
import FetchFun_Comments from './Comments/FetchFile_Comments.jsx'
import FetchFun_Photos from './photos/FetchFile_Photos.jsx'
import FetchFun_Albums from './albums/FetchFile_Albums.jsx'
import FetchFun_Todos from './todos/FetchFile_Todos.jsx'
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>Posts</h1>
      <section>
        <FetchFun_Post />
      </section>
      <hr />

      <h1>Users</h1>
      <section>
        <FetchFun_Users />
      </section>
      <hr />

      <h1>Comments</h1>
      <section>
        <FetchFun_Comments />
      </section>
      <hr />

      <h1>Photos</h1>
      <section>
        <FetchFun_Photos />
      </section>
      <hr />

      <h1>Todos</h1>
      <section>
        <FetchFun_Todos />
      </section>
      <hr />

      <h1>Albums</h1>
      <section>
        <FetchFun_Albums />
      </section>
      <hr />

      <p className="EndOfWebsite">End of Website</p>
    </div>
  );
}

export default App;
