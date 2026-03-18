import { useState } from 'react'

function App() {
  const [author, setAuthor] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [publication, setPublication] = useState(false);

  function handleSubmit(e) {
    e.preventDefault()
    console.log(author, title, body, publication);
    setAuthor('');
    setTitle('');
    setBody('');
    setPublication(false);
  };

  return (
    <>
      <form name="form" className="m-3" onSubmit={handleSubmit}>

        <div name="author" className="mb-3">
          <label htmlFor="author" className="form-label">Author</label>
          <input type="text" name="author" className="form-control" id="author" value={author} placeholder={'Pinco Pallo'} onChange={(e) => (setAuthor(e.target.value))} />
        </div>
        <div name="title" className="mb-3">
          <label htmlFor="title" className="form-label">Title</label>
          <input type="text" name="title" className="form-control" id="title" value={title} placeholder='10 best hacks for web dev' onChange={(e) => (setTitle(e.target.value))} />
        </div>
        <div name="body" className="mb-3">
          <label htmlFor="body" className="form-label">Post body</label>
          <textarea name="body" className="form-control" id="body" value={body} placeholder='1) ...' onChange={(e) => (setBody(e.target.value))} rows="10" />
        </div>
        <div name="public" className="mb-3">
          <label htmlFor="public" className="form-label">Choose saving options</label>
          <select name="public" className="form-select" id="public" value={publication} onChange={(e) => (setPublication(e.target.value === 'true' ? true : false))}>
            <option value={false} >Save draft</option>
            <option value={true} >Publish post</option>
          </select>
        </div>

        <button type="submit" name="" className="btn btn-primary">Submit</button>

      </form>


    </>
  )
}

export default App
