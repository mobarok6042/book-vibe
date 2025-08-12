

const Banner = () => {
    return (
        <div className="hero bg-base-300 min-h-screen">
            <div className="hero-content flex-col lg:flex-row-reverse gap-60">
                <img
                    src="https://cdn.pixabay.com/photo/2018/01/17/18/43/book-3088775_1280.jpg"
                    className="max-w-sm rounded-lg shadow-2xl"
                />
                <div >
                    <h1 className="text-5xl font-bold">Books to freshen up <br /> <span className="text-indigo-700 mt-14">YOUR BOOKSHELF.</span> </h1>

                    <button className="btn btn-primary mt-28">Get Started</button>
                </div>
            </div>
        </div>
    );
};

export default Banner;