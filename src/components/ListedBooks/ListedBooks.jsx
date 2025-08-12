import { useState, useEffect } from 'react';
import ListedBook from '../ListedBook/ListedBook';
const ListedBooks = () => {

    const [books, setBooks] = useState([]);

    useEffect(() => {
    fetch('books.json')
        .then(res => res.json())
        .then(data => setBooks(data));
}, [])


return (
    <div className="grid grid-cols-1 md:rid-cols-2 lg:grid-cols-3 gap-4 mt-10 max-w-8xl mx-auto">
{
    
    books.map (book => <ListedBook key={book.id} book={book}></ListedBook>) 
}
    </div>
);
};

export default ListedBooks;