
const Herosection = () => {

    return (
        <div className="hero">
            <div className="eyebrow">
                STATUS: 200 OK . OPEN TO WORK
            </div>
            <h1>
                Full-stack developer.
                <br /> 
                React on the <span className="accent">client</span>
                ,
                <br />
                Laravel on the <span className="ember">server</span>
                .
            </h1>
            <p className="sub">
               I'm Idriss Msongoro full-stck developer, I build the whole request/response cycle — from the interceptor that retries a 
                failed call to the Eloquent query that answers it.
            </p>

            <div className="cta-row">
                <a href="" className="btn primary">View projects</a>
                <a href="./Idrissa_cv_updated.pdf" download="idriss_cv_updated.pdf" className="btn">Download resume</a>
            </div>

            <div className="trace">
                <div className="trace-row">
                    <div className="node client">
                        <span className="label">CLIENT</span>
                        <span className="sub2">React . Axios</span>
                    </div>
                    <div className="track">
                        <div className="packet"></div>
                    </div>
                    <div className="node server">
                        <span className="label">SERVER</span>
                        <span className="sub2">Laravel . Sactum</span>
                    </div>
                </div>
                <div className="status">
                    request sent with auth token .
                    <span className="code">200</span>
                   response received . retry logic on failure.
                </div>
            </div>
        </div>
    )
}

export default Herosection