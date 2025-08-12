import { Link } from "react-router-dom";

const ErrorPage = () => {
    return (
        <div className="text-center flax flex-col item-center gap-40">
            <h1 className="text-9xl font-extrabold text-red-700">Kaha mare ja raha hai sale....</h1>
            <Link to="/" className="text-3xl font-extrabold text-green-600 bg-slate-500 m-48">Wapas jaa...</Link>
        </div>
    );
};

export default ErrorPage;