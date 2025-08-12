

const ListedBook = ({ book }) => {
    const { image, title, author, genre, audience } = book;
    return (
        
            <div className="border border-gray-200 rounded-lg p-4 m-2 flex flex-col items-center max-w-96">

                <div className="card bg-base-100 w-96 shadow-sm">
                    <figure>
                        <img
                            src={image}
                            alt={`Error fetching photo of ${title}`} />
                    </figure>
                    <div className="card-actions justify-end">
                            <div className="badge badge-outline">{genre}</div>
                            <div className="badge badge-outline">{audience}</div>
                        </div>
                    <div className="card-body">
                        <h2 className="card-title">
                        {title}
                            <div className="badge badge-secondary">By:{author}</div>
                        </h2>
                        
                        
                    </div>
                </div>
            </div>
        
    );
};

export default ListedBook;