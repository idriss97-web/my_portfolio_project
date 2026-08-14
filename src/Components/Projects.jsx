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
                        <h3>Temesa Library Managements System</h3>
                        <p>A short outcome-focused line about what this app does and who it's for.</p>
                        <div className="stack-row">
                            <span className="stack-pill">React</span>
                            <span className="stack-pill">Laravel</span>
                            <span className="stack-pill">MySQL</span>
                        </div>
                    </div>
                </div>
                <div className="project-card">
                    <div className="project-thumb pro2"></div>
                    <div className="project-body">
                        <h3>Bizaa Online System</h3>
                        <p>A short outcome-focused line about what this app does and who it's for.</p>
                        <div className="stack-row">
                            <span className="stack-pill">React</span>
                            <span className="stack-pill">Laravel</span>
                            <span className="stack-pill">MySQL</span>
                            <span className="stack-pill">Tailwind</span>
                        </div>
                    </div>
                </div>

                 <div className="project-card">
                    <div className="project-thumb pro3"></div>
                    <div className="project-body">
                        <h3>Porfolio</h3>
                        <p>A short outcome-focused line about what this app does and who it's for.</p>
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