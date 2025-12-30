import React from "react";

export default function App() {
    return (
        <>
            {/* NAVBAR */}
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
                <div className="container">
                    <a className="navbar-brand" href="#">MyWebsite</a>

                    <button
                        className="navbar-toggler"
                        data-bs-toggle="collapse"
                        data-bs-target="#menu"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="menu">
                        <ul className="navbar-nav ms-auto">
                            <li className="nav-item"><a className="nav-link" href="#">Home</a></li>
                            <li className="nav-item"><a className="nav-link" href="#">About</a></li>
                            <li className="nav-item"><a className="nav-link" href="#">Services</a></li>
                            <li className="nav-item"><a className="nav-link" href="#">Contact</a></li>
                        </ul>
                    </div>
                </div>
            </nav>

            {/* HERO SECTION WITH BACKGROUND IMAGE */}
            <div
                className="d-flex align-items-center text-white text-center"
                style={{
                    height: "80vh",
                    backgroundImage: "url('https://www.pixelstalk.net/wp-content/uploads/images6/Anime-Boy-Wallpaper-Desktop.jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center"
                }}
            >
                <div className="container">
                    <h1 className="fw-bold">Welcome to My Website</h1>
                    <p className="lead">Read Only Manga & Web Novel</p>
                    <button className="btn btn-primary mt-3">Explore More</button>
                </div>
            </div>

            {/* CARD SECTION WITH IMAGES */}
            <div className="container mt-5">
                <div className="row g-4">

                    {/* CARD 1 */}
                    <div className="col-md-4">
                        <div className="card h-100">
                            <img src="https://m.media-amazon.com/images/I/81OYRZEQG7L._AC_UF1000,1000_QL80_.jpg" className="card-img-top" alt="Web Design" />
                            <div className="card-body">
                                <h5 className="card-title">Solo Leveling</h5>
                                <p className="card-text">
                                    Solo Leveling, also alternatively translated as Only I Level Up is a South Korean fantasy web novel written by Chugong. It was serialized in Kakao's digital comic and fiction platform KakaoPage beginning on July 25, 2016, and was later published by D&C Media under their Papyrus label since November 4, 2016.
                                </p>
                                <button className="btn btn-outline-primary">Read More</button>
                            </div>
                        </div>
                    </div>

                    {/* CARD 2 */}
                    <div className="col-md-4">
                        <div className="card h-100">
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSUBGquglVbQZMfttwd23gbq2DwU5O8vcC_g&s" className="card-img-top" alt="React Development" />
                            <div className="card-body">
                                <h5 className="card-title">Demon Slayer</h5>
                                <p className="card-text">
                                    Demon Slayer: Kimetsu no Yaiba is a Japanese manga series written and illustrated by Koyoharu Gotouge. It was serialized in Shueisha's shōnen manga magazine Weekly Shōnen Jump from February 2016 to May 2020, with its chapters collected in 23 tankōbon volumes.
                                </p>
                                <button className="btn btn-outline-primary">Read More</button>
                            </div>
                        </div>
                    </div>

                    {/* CARD 3 */}
                    <div className="col-md-4">
                        <div className="card h-100">
                            <img src="https://m.media-amazon.com/images/M/MV5BOWQwOWY5NTUtMjAyZi00YjQzLTkwODgtNmQwZjU1MGIzZDhjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" className="card-img-top" alt="SEO Friendly" />
                            <div className="card-body">
                                <h5 className="card-title">Bleach</h5>
                                <p className="card-text">
                                    Ichigo Kurosaki never asked for the ability to see ghosts -- he was born with the gift. When his family is attacked by a Hollow -- a malevolent lost soul -- Ichigo becomes a Soul Reaper, dedicating his life to protecting the innocent and helping the tortured spirits themselves find peace.
                                </p>
                                <button className="btn btn-outline-primary">Read More</button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
            {/* CONTACT FORM */}
            <div className="container mt-5">
                <h2 className="text-center">Contact Us</h2>

                <form className="w-50 mx-auto mt-3">
                    <input className="form-control mb-2" placeholder="Name" />
                    <input className="form-control mb-2" placeholder="Email" />
                    <textarea className="form-control mb-2" placeholder="Message"></textarea>
                    <button className="btn btn-success w-100">Send</button>
                </form>
            </div>
            {/* FOOTER */}
            <footer className="bg-dark text-white text-center p-3 mt-5">
                © 2025 MyWebsite | All Rights Reserved
            </footer>
        </>
    );
}
