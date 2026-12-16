
// =================================================
// MY JOURNEY - LIVE WEATHER EXPERIENCE
// =================================================

document.addEventListener("DOMContentLoaded", function () {

    const story = document.getElementById("story");

    // Only activate on the Journey page.

    if (
        document.body.dataset.page !== "journey" ||
        !story ||
        document.getElementById("liveWeather")
    ) {
        return;
    }


    // =============================================
    // WEATHER STYLING
    // =============================================

    const style = document.createElement("style");

    style.textContent = `

        body[data-page="journey"] {
            --journey-sky:
                linear-gradient(135deg, #102036, #365e80);
        }

        body[data-journey-weather="sunny"] {
            --journey-sky:
                linear-gradient(135deg, #624017, #a06b26);
        }

        body[data-journey-weather="cloudy"] {
            --journey-sky:
                linear-gradient(135deg, #344455, #526577);
        }

        body[data-journey-weather="rain"] {
            --journey-sky:
                linear-gradient(135deg, #122638, #395873);
        }

        body[data-journey-weather="snow"] {
            --journey-sky:
                linear-gradient(135deg, #29465f, #4b6c87);
        }

        body[data-journey-weather="night"] {
            --journey-sky:
                linear-gradient(135deg, #080e20, #242e50);
        }

        body[data-journey-weather="storm"] {
            --journey-sky:
                linear-gradient(135deg, #111827, #42445c);
        }


        /* DYNAMIC HERO BACKGROUND */

      

        body[data-page="journey"][data-journey-weather]:not(.terminal-mode)
        .hero.journey-hero {
            background: var(--journey-sky);
        }


        /* MAIN WEATHER SECTION */

        #liveWeather {

            position: relative;
            isolation: isolate;
            overflow: hidden;

            max-width: 1160px;
            width: calc(100% - 48px);

            margin: 40px auto;
            padding: 35px 24px;

            text-align: center;

            color: white;
            background: var(--journey-sky);

            border: 1px solid #ffffff45;
            border-radius: 18px;

            box-shadow: 0 15px 35px #0004;

        }

        #liveWeather .weather-kicker {

            font-size: 11px;
            letter-spacing: .16em;
            font-weight: 700;

        }

        #liveWeather h2 {

            color: white;

        }


        /* CITY SELECTION BUTTONS */

        #liveWeather .weather-controls {

            display: flex;
            flex-wrap: wrap;

            justify-content: center;
            align-items: center;

            gap: 10px;
            margin: 18px 0;

        }

        #liveWeather button,
        #liveWeather select {

            padding: 10px 15px;

            border: 1px solid #ffffff65;
            border-radius: 8px;

            background: #14263b;
            color: white;

            font: inherit;

            transition:
                transform .3s,
                box-shadow .3s;

        }

        #liveWeather button[aria-pressed="true"] {

            background: white;
            color: #14263b;

        }

        #liveWeather button:hover:not(:disabled) {

            transform: translateY(-3px);
            box-shadow: 0 0 15px #ffffff40;

        }

        #liveWeather button:disabled {

            opacity: .65;
            cursor: wait;

        }


        /* WEATHER DISPLAY */

        #liveWeather .weather-display {

            max-width: 440px;

            margin: 20px auto;
            padding: 22px;

            border: 1px solid #ffffff40;
            border-radius: 12px;

            background: #0004;

            backdrop-filter: blur(8px);

        }

        #jwIcon {

            font-size: 52px;

            animation:
                jwFloat 4s ease-in-out infinite;

        }

        #jwTemp {

            font: 700 clamp(2.5rem, 7vw, 4rem)/1.2
                "Space Grotesk", sans-serif;

        }

        #jwCondition {

            font-weight: 600;
            margin: 8px 0;

        }

        #jwMeaning {

            font-style: italic;
            color: #e4efff;

        }

        #jwUpdated,
        #liveWeather .weather-credit,
        #jwPreviewStatus {

            font-size: 12px;
            color: #e4efff;

        }

        #liveWeather .weather-credit {

            margin-top: 16px;
            margin-bottom: 0;

        }

        #liveWeather .weather-credit a {

            color: white;
            text-decoration: underline;

        }


        /* ANIMATED RAIN */

        body[data-journey-weather="rain"]
        #liveWeather::before,

        body[data-journey-weather="storm"]
        #liveWeather::before {

            content: "";

            position: absolute;
            inset: -80px;

            z-index: -1;
            pointer-events: none;

            background:

                repeating-linear-gradient(
                    115deg,
                    transparent 0 35px,
                    #c4e7ff35 36px,
                    transparent 38px
                );

            animation: jwRain 1s linear infinite;

        }


        /* ANIMATED SNOW */

        body[data-journey-weather="snow"]
        #liveWeather::before {

            content: "";

            position: absolute;
            inset: -80px 0;

            z-index: -1;
            pointer-events: none;

            background-image:

                radial-gradient(
                    circle,
                    #fff9 2px,
                    transparent 3px
                ),

                radial-gradient(
                    circle,
                    #fff6 3px,
                    transparent 4px
                );

            background-size:
                65px 65px,
                95px 95px;

            animation: jwSnow 10s linear infinite;

        }


        /* TERMINAL MODE */

        body.terminal-mode #liveWeather {

            border-color: #65ffb3;

        }


        /* ANIMATION KEYFRAMES */

        @keyframes jwFloat {

            50% {
                transform: translateY(-8px);
            }

        }

        @keyframes jwRain {

            from {
                transform: translateY(-40px);
            }

            to {
                transform: translateY(40px);
            }

        }

        @keyframes jwSnow {

            to {
                background-position:
                    65px 260px,
                    95px 380px;
            }

        }


        /* DESKTOP MEDIA QUERY */

        @media (min-width: 1001px) {

            #liveWeather {

                padding: 45px 35px;

            }

        }


        /* TABLET MEDIA QUERY */

        @media (min-width: 600px)
        and (max-width: 1000px) {

            #liveWeather {

                padding: 30px 22px;

            }

        }


        /* MOBILE MEDIA QUERY */

        @media (max-width: 599px) {

            #liveWeather {

                width: calc(100% - 24px);
                margin: 24px auto;
                padding: 25px 15px;

            }

        }


        /* REDUCED MOTION ACCESSIBILITY */

        @media (prefers-reduced-motion: reduce) {

            #jwIcon,
            #liveWeather::before {

                animation: none !important;

            }

            #liveWeather button {

                transition: none;

            }

        }

    `;

    document.head.appendChild(style);


    // =============================================
    // CREATE THE WEATHER SECTION
    // =============================================

    story.insertAdjacentHTML("beforebegin", `

        <section id="liveWeather"
                 aria-labelledby="jwHeading">

            <p class="weather-kicker">

                CONNECTING MY TWO WORLDS

            </p>

            <h2 id="jwHeading">

                Two Places. One Journey.

            </h2>

            <p>

                Where my story began and where
                my next chapter is unfolding.

            </p>

            <div class="weather-controls"
                 role="group"
                 aria-label="Choose a city">

                <button type="button"
                        data-jw-city="halifax"
                        aria-pressed="true">

                    🇨🇦 Halifax

                </button>

                <button type="button"
                        data-jw-city="kuwait"
                        aria-pressed="false">

                    🇰🇼 Kuwait

                </button>

            </div>


            <div class="weather-display"
                 aria-live="polite">

                <div id="jwIcon"
                     aria-hidden="true">

                    🌍

                </div>

                <h3 id="jwCity">

                    Halifax, Canada

                </h3>

                <div id="jwTemp">

                    --°C

                </div>

                <p id="jwCondition">

                    Loading weather...

                </p>

                <p id="jwMeaning">

                    Where my next chapter began.

                </p>

                <p id="jwUpdated"></p>

            </div>


            <div class="weather-controls">

                <button type="button"
                        id="jwRefresh">

                    ↻ Refresh Weather

                </button>

                <label for="jwPreview">

                    Theme:

                </label>

                <select id="jwPreview">

                    <option value="live">

                        Live Weather

                    </option>

                    <option value="sunny">

                        ☀️ Sunshine Preview

                    </option>

                    <option value="cloudy">

                        ☁️ Cloudy Preview

                    </option>

                    <option value="rain">

                        🌧️ Rain Preview

                    </option>

                    <option value="snow">

                        ❄️ Snow Preview

                    </option>

                    <option value="night">

                        🌙 Night Preview

                    </option>

                    <option value="storm">

                        ⛈️ Storm Preview

                    </option>

                </select>

            </div>


            <p id="jwPreviewStatus">

                Theme follows current weather.

            </p>

            <p class="weather-credit">

                Weather data:

                <a href="https://open-meteo.com/"
                   target="_blank"
                   rel="noopener noreferrer">

                    Open-Meteo

                </a>

                · Model-based current conditions

            </p>

        </section>

    `);


    // =============================================
    // CITY INFORMATION
    // =============================================

    const cities = {

        halifax: {

            name: "Halifax, Canada",

            lat: 44.6488,

            lon: -63.5752,

            meaning: "Where my next chapter began."

        },

        kuwait: {

            name: "Kuwait City, Kuwait",

            lat: 29.3759,

            lon: 47.9774,

            meaning: "Where my story began."

        }

    };


    const byId = id => document.getElementById(id);

    const cityButtons =
        document.querySelectorAll("[data-jw-city]");

    let selectedCity = "halifax";

    let liveTheme = "";

    let requestNumber = 0;

    let controller;


    // =============================================
    // INTERPRET WEATHER CODES
    // =============================================

    function describeWeather(code, isDay) {

        if ([95, 96, 99].includes(code)) {

            return [

                "storm",
                "⛈️",
                "Thunderstorms"

            ];

        }

        if ([71, 73, 75, 77, 85, 86].includes(code)) {

            return [

                "snow",
                "❄️",
                "Snow"

            ];

        }

        if ([51, 53, 55, 56, 57, 61, 63, 65,
             66, 67, 80, 81, 82].includes(code)) {

            return [

                "rain",
                "🌧️",
                "Rain or drizzle"

            ];

        }

        if ([45, 48].includes(code)) {

            return [

                "cloudy",
                "🌫️",
                "Fog"

            ];

        }

        if ([2, 3].includes(code)) {

            return [

                "cloudy",
                "☁️",
                "Partly cloudy or overcast"

            ];

        }

        if ([0, 1].includes(code)) {

            if (isDay === 0) {

                return [

                    "night",
                    "🌙",
                    "Clear night"

                ];

            }

            return [

                "sunny",
                "☀️",
                "Clear or mostly clear"

            ];

        }

        return [

            "cloudy",
            "🌍",
            "Conditions unavailable"

        ];

    }


    // =============================================
    // APPLY LIVE OR MANUAL WEATHER THEME
    // =============================================

    function applyTheme() {

        const preview = byId("jwPreview").value;

        const theme =
            preview === "live" ? liveTheme : preview;

        if (theme) {

            document.body.dataset.journeyWeather =
                theme;

        } else {

            delete document.body.dataset.journeyWeather;

        }

        byId("jwPreviewStatus").textContent =

            preview === "live"

                ? (

                    liveTheme

                        ? "Theme follows current weather."

                        : "Default theme while weather is unavailable."

                  )

                : "Theme preview only — weather readings remain live.";

    }


    // =============================================
    // FETCH LIVE WEATHER DATA
    // =============================================

    async function loadWeather() {

        const city = cities[selectedCity];

        const request = ++requestNumber;

        // Cancel any previous request.

        if (controller) {

            controller.abort();

        }

        controller = new AbortController();

        const currentController = controller;

        const timeout = setTimeout(

            () => currentController.abort(),

            10000

        );


        // Loading state.

        byId("jwCity").textContent = city.name;

        byId("jwMeaning").textContent = city.meaning;

        byId("jwTemp").textContent = "--°C";

        byId("jwIcon").textContent = "🌍";

        byId("jwCondition").textContent =
            "Loading weather...";

        byId("jwUpdated").textContent = "";

        byId("jwRefresh").disabled = true;

        liveTheme = "";

        applyTheme();


        try {

            const url =

                "https://api.open-meteo.com/v1/forecast" +

                "?latitude=" + city.lat +

                "&longitude=" + city.lon +

                "&current=temperature_2m,weather_code,is_day" +

                "&timezone=auto" +

                "&temperature_unit=celsius";


            const response = await fetch(url, {

                signal: currentController.signal

            });


            if (!response.ok) {

                throw new Error("Weather request failed");

            }

            const data = await response.json();


            // Ignore outdated responses.

            if (request !== requestNumber) {

                return;

            }


            if (

                !data.current ||

                !Number.isFinite(
                    data.current.temperature_2m
                )

            ) {

                throw new Error("Missing weather data");

            }


            const current = data.current;

            const [theme, icon, description] =

                describeWeather(

                    current.weather_code,

                    current.is_day

                );


            liveTheme = theme;


            byId("jwTemp").textContent =

                Math.round(current.temperature_2m) +

                "°C";


            byId("jwIcon").textContent = icon;


            byId("jwCondition").textContent =

                description;


            byId("jwUpdated").textContent =

                "Weather time: " +

                String(current.time || "")
                    .replace("T", " ") +

                " (local city time)";


            applyTheme();


        } catch (error) {

            if (request === requestNumber) {

                byId("jwCondition").textContent =

                    "Weather unavailable. Refresh or try a theme preview.";

            }

            console.error(error);


        } finally {

            clearTimeout(timeout);

            if (request === requestNumber) {

                byId("jwRefresh").disabled = false;

            }

        }

    }


    // =============================================
    // CITY SELECTION
    // =============================================

    cityButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            selectedCity = button.dataset.jwCity;

            cityButtons.forEach(function (item) {

                item.setAttribute(

                    "aria-pressed",

                    String(item === button)

                );

            });

            loadWeather();

        });

    });


    // MANUAL REFRESH

    byId("jwRefresh").addEventListener(

        "click",

        loadWeather

    );


    // MANUAL THEME PREVIEW

    byId("jwPreview").addEventListener(

        "change",

        applyTheme

    );


    // INITIAL WEATHER REQUEST

    loadWeather();


    // AUTOMATIC REFRESH EVERY 15 MINUTES

    setInterval(function () {

        if (!document.hidden) {

            loadWeather();

        }

    }, 900000);

});
