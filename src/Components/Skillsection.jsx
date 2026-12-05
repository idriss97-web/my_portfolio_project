const Skillsection = () => {

    return (
        <section className="skill-section">
            <div className="route">
                Skills
            </div>
            <h2>Stack</h2>
            <div class="skills-grid">
                <div class="skill-card">
                    <span class="tag react">FRONTEND</span>
                    <div style={{fontFamily:'JetBrains Mono monospace', fontWeight:'700'}}>React 18</div>
                    <ul>
                        <li>Vite, TanStack Query, Zustand</li>
                        <li>React Hook Form + validation</li>
                        <li>Axios interceptors, token refresh flows</li>
                        <li>Tailwind CSS</li>
                    </ul>
                </div>
                <div class="skill-card">
                    <span class="tag laravel">BACKEND</span>
                    <div style={{fontFamily:'JetBrains Mono monospace', fontWeight:'700'}}>Laravel 11</div>
                    <ul>
                        <li>REST APIs, resource controllers</li>
                        <li>Form Requests + policy authorization</li>
                        <li>Eloquent ORM, MySQL</li>
                        <li>Sanctum authentication</li>
                    </ul>
                </div>

                <div class="skill-card">
                    <span class="tag nodejs">BACKEND</span>
                    <div style={{fontFamily:'JetBrains Mono monospace', fontWeight:'700'}}>Node js</div>
                    <ul>
                        <li>REST APIs, resource controllers</li>
                        <li>Form Requests Handling + Validations</li>
                        <li>JWT Authentications</li>
                        <li>Payments API Intergrations</li>
                    </ul>
                </div>
            </div>
        </section>
    )
}

export default Skillsection