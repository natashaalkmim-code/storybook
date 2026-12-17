import { useState } from 'react';
import './BookShelf.css';

const books = [
  { title: 'THE BEGINNING', author: 'STORYBOOK', color: '#c18b9b', width: 28, height: 142, tilt: -7 },
  { title: 'IDEAS', author: 'VOL. I', color: '#76967b', width: 29, height: 154, tilt: -2 },
  { title: 'WONDER', author: 'VOL. II', color: '#ce8e6a', width: 25, height: 167, tilt: 1 },
  { title: 'POSSIBILITIES', author: 'VOL. III', color: '#adb5c9', width: 31, height: 149, tilt: -3 },
  { title: 'A STORY', subtitle: 'worth telling', author: 'STORYBOOK STUDIO', color: '#505169', width: 113, height: 180, feature: true, tilt: 0 },
  { title: 'BECOMING', author: 'VOL. IV', color: '#dec26f', width: 26, height: 156, tilt: 4 },
  { title: 'MEANING', author: 'VOL. V', color: '#9d7e87', width: 31, height: 165, tilt: -2 },
  { title: 'GROWTH', author: 'VOL. VI', color: '#7a9e92', width: 27, height: 145, tilt: 3 },
  { title: 'THE NEXT CHAPTER', author: 'VOL. VII', color: '#c87f71', width: 32, height: 169, tilt: 7 },
];

export default function BookShelf() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="story-books" aria-label="An animated bookshelf from Storybook Studio">
      <div className="story-books__heading">
        <span>AN OPEN ENDING</span>
        <h2>Every great story starts somewhere.</h2>
        <p>Which chapter will you open next?</p>
      </div>
      <div className="story-books__shelf" role="group" aria-label="Interactive books">
        <div className="story-books__row">
          {books.map((book, index) => (
            <button
              className={`story-books__book${book.feature ? ' story-books__book--feature' : ''}${selected === index ? ' is-selected' : ''}`}
              type="button"
              key={book.title}
              aria-label={`Open ${book.title}`}
              aria-pressed={selected === index}
              style={{
                '--book-color': book.color,
                '--book-w': `${book.width}px`,
                '--book-h': `${book.height}px`,
                '--book-angle': `${book.tilt}deg`,
                '--book-index': index,
              }}
              onClick={() => setSelected(selected === index ? null : index)}
            >
              <span className="story-books__book-face">
                <span className="story-books__book-title">{book.title}</span>
                {book.subtitle && <span className="story-books__book-subtitle">{book.subtitle}</span>}
                <span className="story-books__book-author">{book.author}</span>
              </span>
              <span className="story-books__book-pages" aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className="story-books__shelf-edge" aria-hidden="true" />
      </div>
      <div className="story-books__closing" aria-live="polite">
        {selected === null ? 'TAP A BOOK TO TURN A PAGE' : books[selected].feature ? 'Your story is worth telling.' : `${books[selected].title.toLowerCase()} — there is more to discover.`}
      </div>
      <a className="story-books__cta" href="mailto:chapter@storybookstudio.com">Shall we begin? <span aria-hidden="true">↗</span></a>
    </section>
  );
}
