const Projects = () => {

    return (
        <section className="project-section">
            <div className="route">
                Projects
            </div>
            <h2>Selected work</h2>
            <div className="projects-grid">
                <div className="project-card">
                    <div className="project-thumb">
                        
                    </div>
                    <div className="project-body">
                        <h3>TEMESA (MMTE) </h3>
                        <p>The Debt managements system for Tanzania Electrical ,Mechanical , and  Electronic Agency (TEMESA).</p>
                        <div className="stack-row">
                            <span className="stack-pill">Laravel</span>
                            <span className="stack-pill">MySQL</span>
                        </div>
                     <a href="https://www.mmte.temesa.go.tz">mmte ➡️</a>
                    </div>
                </div>
                <div className="project-card">
                    <div className="project-thumb pro2"></div>
                    <div className="project-body">
                        <h3>Bizaa Online System</h3>
                        <p>Bizaa Managements system bults for managing local markets, in order to meets some bussiness goals.</p>
                        <div className="stack-row">
                            <span className="stack-pill">React</span>
                            <span className="stack-pill">Laravel</span>
                            <span className="stack-pill">MySQL</span>
                            <span className="stack-pill">Tailwind</span>
                        </div>
                         <a href="https://www.bizaa.co.tz">Bizaa ➡️</a>
                    </div>
                </div>
                 <div className="project-card">
                    <div className="project-thumb pro3"></div>
                    <div className="project-body">
                        <h3>Porfolio</h3>
                        <p>Portfolio page, that describes my Skills, Experinces and differents projects that I bult</p>
                        <div className="stack-row">
                            <span className="stack-pill">React</span>
                            <span className="stack-pill">Tailwind</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Projects