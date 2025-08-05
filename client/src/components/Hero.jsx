

const Hero = () => {
    return (
        <section className="px-4 py-5 my-5 text-center">
            <h1 className="display-5 fw-bold text-body-emphasis">Hello, I am Mohammed Farman</h1>
            <div className="col-lg-6 mx-auto">

                <p className="lead mb-4">
                    I'm a full-stack developer with a strong interest in building modern, responsive web applications, and a deep enthusiasm for Machine Learning and Artificial Intelligence.


                </p>
                <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">

                    <button type="button" className="btn btn-primary btn-lg px-4 gap-3">
                        My Resume
                    </button>
                    <a href="#contact" type="button" className="btn btn-outline-secondary btn-lg px-4">
                        Contact Me
                    </a>
                </div>
            </div>
        </section>

    )
}

export default Hero