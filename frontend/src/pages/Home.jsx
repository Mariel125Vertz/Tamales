import { Link } from "react-router-dom";
import portada from "../assets/portada.jpg";

function Home() {
    return (
        <div
            className="min-h-screen bg-cover bg-center"
            style={{
                backgroundImage: `url(${portada})`
            }}
        >
            <div className="min-h-screen bg-black/50">

                <nav className="flex justify-between items-center px-10 py-6">

                    <h1 className="text-3xl font-bold text-amber-200">
                        Tamales El Canalejo
                    </h1>

                    <Link
                        to="/login"
                        className="border border-amber-300 text-amber-200 px-6 py-2 rounded-full hover:bg-amber-300 hover:text-black transition"
                    >
                        Acceder
                    </Link>

                </nav>

                <div className="flex flex-col justify-center items-center text-center mt-24">

                    <h1 className="text-6xl font-bold text-amber-100 max-w-4xl">
                        TAMALES EL CANALEJO
                    </h1>

                    <p className="text-2xl text-amber-200 mt-6">
                        Tradición, sabor y calidad en cada tamal
                    </p>

                    <div className="mt-16 max-w-3xl bg-black/40 p-6 rounded-2xl backdrop-blur-sm">

                        <h2 className="text-3xl font-bold text-amber-100 mb-4">
                            Sobre nosotros
                        </h2>

                        <p className="text-amber-200 text-lg leading-relaxed">
                            En <span className="font-semibold">Tamales El Canalejo</span> nos dedicamos a mantener viva la tradición
                            de los tamales caseros, elaborados con ingredientes frescos y recetas familiares.
                            Cada tamal es preparado con dedicación, cuidando el sabor, la calidad y la experiencia
                            de nuestros clientes.
                        </p>

                        
                    </div>



                </div>

            </div>
        </div>
    );
}

export default Home;