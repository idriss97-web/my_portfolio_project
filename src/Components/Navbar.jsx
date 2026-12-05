const Navbar = () => {
    return (
        <div className="navbar">
          <div className="logo">
            <svg width="200" height="80" viewBox="0 0 360 120" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    {/* <style>
                        .word {font - family: 'JetBrains Mono', 'Courier New', monospace; font-weight: 800; }
                        .dot {font - family: 'JetBrains Mono', 'Courier New', monospace; font-weight: 800; }
                    </style> */}
                </defs>

                {/* <!-- Mark: orbit path (request/response loop) with the initial "i" as the client node --> */}
                <g transform="translate(10, 10)">
                    {/* <!-- orbit ring --> */}
                    <circle cx="50" cy="50" r="42" fill="none" stroke="#14161C" stroke-width="2" stroke-dasharray="1 7" stroke-linecap="round" />

                    {/* <!-- server node (response, teal) --> */}
                    <circle cx="50" cy="8" r="6" fill="#146B74" />
                    
                    {/* <!-- client node (request, ember) --> */}
                    <circle cx="50" cy="92" r="6" fill="#E14B3D" />

                    {/* <!-- the "i" --> */}
                    <circle cx="50" cy="38" r="5" fill="#14161C" />
                    <rect x="45.5" y="50" width="9" height="34" rx="4.5" fill="#14161C" />
                </g>

                {/* <!-- Wordmark --> */}
                <text x="130" y="68" class="word" font-size="34" fill="#14161C" letter-spacing="-1">idriss<tspan fill="#E14B3D">.</tspan>dev</text>
            </svg>
            </div>
            <div className="nav-links">
              <a href="" className="route-nav">Projects</a>
              <a href="" className="route-nav">Skills</a>
              <a href="" className="route-nav">Contacts</a>
            </div>
        </div>
    )
}

export default Navbar