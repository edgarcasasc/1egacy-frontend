<script>
    import { fade } from 'svelte/transition';
    import { trackEvent } from '$lib/utils/analytics';
</script>

<svelte:head>
    <title>El Códice del Legado | Historia y memoria familiar | 1egacy</title>
    <meta name="description" content="Descubre el Códice del Legado de 1egacy. Un viaje por la historia de los apellidos, la heráldica, los orígenes y la memoria de quienes nos precedieron." />
    <link rel="canonical" href="https://somos1egacy.com/codice-del-legado" />
</svelte:head>

<div class="codice-wrapper">

    <section class="hero-section">
        <div class="hero-background"></div>
        
        <div class="hero-content">
            <h1>El Códice del Legado</h1>
            <h2>Hubo un tiempo en que tus abuelos también fueron niños, tuvieron sueños y se preguntaron qué sería de su futuro. Hoy, parte de su historia continúa contigo.</h2>
            
            <a 
                href="#descubrir-codice" 
                class="cta-button"
                on:click={() => trackEvent('cta_click', { cta_text: 'DESCUBRIR EL CÓDICE', source_section: 'hero' })}
            >DESCUBRIR EL CÓDICE</a>
            <p class="hero-micro">Memoria · Identidad · Permanencia</p>
        </div>
        
        <div class="scroll-down-arrow" aria-label="Ir a la siguiente sección"></div>
    </section>

    <section class="problem-section-futuristic" id="problem-section">
        <h3>¿Cuánto sabes realmente de tus bisabuelos?</h3>
        <p class="key-question-futuristicdos">
            Quizá conoces sus nombres. Tal vez conservas alguna fotografía. Pero ¿sabes cómo se conocieron, qué soñaban o qué tuvieron que dejar atrás para comenzar una nueva vida?
        </p>
        <p class="key-question-futuristic">
            Cada generación guarda historias que podrían desaparecer con ella.
        </p>
        <p class="key-question-futuristic">
            <strong><em>Y algún día, alguien se preguntará lo mismo sobre ti.</em></strong>
        </p>
    </section>

    <section class="solution-section-futuristic" id="descubrir-codice">
        <h3 class="title-serif">Una historia escrita para el futuro.</h3>
        <div class="solution-content-futuristic">
            <div class="solution-image-futuristic">
                <img src="/articulos/El-Cedice-del-Legado.webp" alt="El Códice del Legado edición física" loading="lazy">
            </div>
            <div class="solution-text-futuristic">
                <p>
                    El Códice del Legado nace de una idea sencilla. Que las próximas generaciones puedan conocer a quienes hicieron posible su existencia.
                </p>
                <p>
                    Una experiencia editorial que reúne historia, memoria, arte y tecnología para explorar los orígenes de un apellido y conservar las historias que dan identidad a una familia.
                </p>
                <p>
                    Un encuentro entre quienes estuvieron antes, quienes somos hoy y quienes todavía están por llegar.
                </p>
            </div>
        </div>
    </section>

    <section class="specs-section-futuristic">
        <h2 class="title-serif" style="text-align: center; margin-bottom: 40px;">
            Una historia, tres formas de trascender
        </h2>

        <ul class="features-grid">
            <li>
                <h4>El legado digital</h4>
                <p>Recorrer los caminos de tus antepasados, descubrir lugares lejanos y explorar siglos de historia con la tecnología de nuestro tiempo.</p>
            </li>

            <li>
                <h4>El legado material</h4>
                <p>Abrir un libro, tocar sus páginas y contemplar un símbolo que algún día otras manos sostendrán.</p>
            </li>

            <li>
                <h4>El legado audiovisual</h4>
                <p>Volver a escuchar una voz, reconocer una sonrisa y revivir aquellos instantes que el tiempo amenaza con borrar.</p>
            </li>
        </ul>
    </section>

    <section class="features-list-futuristic">
        <h2 class="title-serif">Las páginas de nuestro pasado</h2>
        <p>Cada historia puede descubrirse desde diferentes perspectivas.</p>
        
        <ul class="features-grid">
            <li>
                <h4>El origen</h4>
                <p>El nacimiento de un apellido, su significado y el mundo en el que apareció por primera vez.</p>
            </li>
            <li>
                <h4>Los caminos</h4>
                <p>Los territorios, las migraciones y los acontecimientos que llevaron los apellidos a nuevas tierras.</p>
            </li>
            <li>
                <h4>Los símbolos</h4>
                <p>El significado de las figuras, colores y elementos que forman parte de la tradición heráldica.</p>
            </li>
            <li>
                <h4>Los protagonistas</h4>
                <p>Las personas cuyas decisiones, acciones y circunstancias dejaron una huella en la historia.</p>
            </li>
            <li>
                <h4>La memoria</h4>
                <p>Fotografías, documentos y relatos que conservan pequeños fragmentos de otras épocas.</p>
            </li>
             <li>
                 <h4>El legado</h4>
                 <p>Aquello que elegimos transmitir y que algún día formará parte de la historia de quienes nos sucedan.</p>
             </li>
        </ul>
        <p class="section-note">Cada historia es única. Las fuentes disponibles determinan qué podemos conocer y qué permanece como un misterio.</p>
    </section>

    <section class="process-list-futuristic">
        <h2 class="title-serif">Un viaje a través del tiempo</h2>
        <p>Toda gran historia comienza con la curiosidad de alguien dispuesto a descubrirla.</p>
        
        <ol class="process-timeline">
            <li>
                <h4>1. La pregunta</h4>
                <p>¿De dónde viene mi apellido? ¿Quiénes lo llevaron antes que yo? ¿Qué historias permanecen ocultas en el tiempo?</p>
            </li>
            <li>
                <h4>2. Las huellas</h4>
                <p>Un registro antiguo, una carta, un mapa o una fotografía pueden abrir una ventana hacia un mundo que creíamos perdido.</p>
            </li>
            <li>
                <h4>3. El relato</h4>
                <p>Los nombres y las fechas adquieren significado cuando descubrimos las circunstancias, los desafíos y las decisiones de quienes los protagonizaron.</p>
            </li>
            <li>
                <h4>4. La trascendencia</h4>
                <p>Una historia permanece viva cada vez que alguien decide contarla de nuevo.</p>
            </li>
        </ol>
        <p class="section-note">El pasado nos ayuda a comprender quiénes somos. El presente nos permite decidir qué historia dejaremos.</p>
    </section>

    <section class="testimonials-futuristic">
        <h2 class="title-serif">El valor de recordar</h2>
        <div class="testimonial-item">
            <blockquote>
                <p>"La última persona que recuerda la voz de tu bisabuelo guarda algo que ninguna fotografía podrá devolverte."</p>
            </blockquote>
            <footer> La memoria <span>1egacy</span> </footer>
        </div>
        <div class="testimonial-item">
            <blockquote>
                <p>"Quizá hoy estés viviendo uno de esos momentos que tus nietos desearán conocer algún día."</p>
            </blockquote>
            <footer> El legado <span>1egacy</span> </footer>
        </div>
    </section>

    <section class="final-cta-futuristic" id="solicitar-consulta">
        <h2 class="title-serif">Algún día, tú también serás un antepasado.</h2>
        <p><strong>¿Qué te gustaría que supieran de ti?</strong></p>
        <p>
            En 1egacy creemos que toda generación merece la oportunidad de conocer las historias que la precedieron y preservar aquellas que está escribiendo.
        </p>
        <a 
            href="/solicitar-consulta?interes=Códice%20digital" 
            class="cta-button"
            on:click={() => trackEvent('cta_click', { cta_text: 'REGISTRAR MI INTERÉS', source_section: 'final_cta' })}
        >REGISTRAR MI INTERÉS</a>
        <p class="cta-micro">El Códice personalizado es un proyecto editorial de pago. Actualmente, las investigaciones individuales se encuentran en pausa.</p>
    </section>

</div>

<style>
    /* --- FIX CRÍTICO: ELIMINAR ESPACIO SUPERIOR --- */
    /* Forzamos que el contenedor principal del sitio no tenga padding superior en esta página */
    :global(body), :global(#main-content), :global(main) {
        padding-top: 0 !important;
        margin-top: 0 !important;
    }

    .codice-wrapper {
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif;
        color: #e0e0e0;
        line-height: 1.7;
        width: 100%;
        overflow-x: hidden;
        background-color: #121212;
    }

    h1, h2.title-serif, h3.title-serif {
         font-family: "Palatino Linotype", "Book Antiqua", Palatino, serif;
         font-weight: 400;
         color: #f5f5f5;
         text-shadow: 0 1px 3px rgba(0,0,0,0.5);
    }

    section:not(.hero-section) {
        padding: 80px 40px;
        max-width: 1100px;
        margin: 0 auto 60px auto;
        border-radius: 12px;
        background-color: #1a1a1a;
        box-shadow: 0 0 30px rgba(0, 0, 0, 0.4);
        box-sizing: border-box;
    }

    /* BOTONES */
    .cta-button {
        display: inline-block;
        padding: 15px 30px;
        background-color: #c0a062;
        color: #121212;
        text-decoration: none;
        font-weight: bold;
        font-size: 1.1rem;
        border-radius: 5px;
        transition: background-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
        cursor: pointer;
        border: none;
        text-transform: uppercase;
        letter-spacing: 1px;
    }

    .cta-button:hover {
        background-color: #a08450;
        transform: translateY(-2px);
        box-shadow: 0 4px 10px rgba(192, 160, 98, 0.3);
    }

    .hero-micro, .cta-micro {
        font-size: 0.85rem;
        color: #888;
        margin-top: 1rem;
        font-style: italic;
    }

    .section-note {
        font-size: 0.9rem;
        color: #666;
        margin-top: 2rem;
        font-style: italic;
    }

    /* --- HERO --- */
    .hero-section {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        min-height: 100vh;
        width: 100%;
        position: relative;
        text-align: center;
        color: white;
        overflow: hidden;
        /* No margins or paddings that push content down */
        margin: 0;
        padding: 0;
    }

    /* IMAGEN DE FONDO */
    .hero-background {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 0;
        background-image: url('/articulos/back_codice.webp');
        background-size: cover;
        background-position: center;
        filter: brightness(0.4);
    }

    .hero-content {
        max-width: 800px;
        padding: 20px;
        position: relative;
        z-index: 1;
        /* Un pequeño padding superior para compensar visualmente el menú transparente si es necesario */
        padding-top: 80px; 
    }

    .hero-content h1 {
        font-family: "Palatino Linotype", "Book Antiqua", Palatino, serif;
        font-size: clamp(3rem, 8vw, 4.5rem);
        font-weight: 500;
        line-height: 1.2;
        margin-bottom: 0.5em;
        color: #f5f5f5;
    }
    .hero-content h2 {
        font-size: clamp(1.1rem, 3vw, 1.6rem);
        font-weight: 300;
        line-height: 1.5;
        margin-bottom: 2em;
        color: #e0e0e0;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }

    .scroll-down-arrow {
        position: absolute; bottom: 30px; left: 50%;
        transform: translateX(-50%); width: 30px; height: 50px;
        z-index: 2;
    }
    .scroll-down-arrow::before, .scroll-down-arrow::after {
        content: ''; position: absolute; top: 60%; left: 50%;
        width: 2px; height: 20px; background-color: white;
    }
    .scroll-down-arrow::before { transform: translateX(-50%) rotate(45deg); }
    .scroll-down-arrow::after { transform: translateX(-50%) rotate(-45deg); }

    /* --- PROBLEM --- */
    .problem-section-futuristic {
        max-width: 750px;
        text-align: center;
    }
    .problem-section-futuristic h3 {
        font-family: "Palatino Linotype", "Book Antiqua", Palatino, serif;
        font-size: 2em; color: #e0e0e0; margin-bottom: 1.5em; font-weight: 400;
    }
    .key-question-futuristic, .key-question-futuristicdos {
        font-size: 1.2em; color: #bdbdbd; margin-bottom: 1.5em;
    }
    .key-question-futuristic {
        font-size: 1.4em; color: #f5f5f5; font-weight: 500; font-style: italic;
        margin-top: 2em; padding-top: 1.5em;
        border-top: 1px solid rgba(192, 160, 98, 0.3);
        display: inline-block;
    }

    /* --- SOLUTION --- */
    .solution-section-futuristic h3.title-serif { font-size: 2.8em; margin-bottom: 50px; text-align: center; }
    .solution-content-futuristic { display: flex; align-items: center; gap: 60px; }
    .solution-image-futuristic { flex: 1; max-width: 500px; }
    .solution-image-futuristic img {
        width: 100%; height: auto; display: block; border-radius: 4px;
        box-shadow: 0 15px 35px rgba(0,0,0,0.3);
    }
    .solution-text-futuristic { flex: 1.1; text-align: left; }
    .solution-text-futuristic p { font-size: 1.1em; color: #bdbdbd; margin-bottom: 1.5em; }
    
    /* --- FEATURES --- */
    .features-list-futuristic { text-align: center; }
    .features-list-futuristic h2.title-serif { font-size: 2.8em; margin-bottom: 20px; }
    .features-list-futuristic > p { font-size: 1.3em; color: #bdbdbd; margin-bottom: 50px; }
    
    .features-grid {
        list-style: none; padding: 0; display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px;
    }
    .features-grid li {
        background-color: #222; padding: 30px; border-radius: 8px;
        border: 1px solid #333; transition: transform 0.3s ease;
        text-align: left;
    }
    .features-grid li:hover { transform: translateY(-5px); border-color: #c0a062; }
    .features-grid h4 {
        font-size: 1.2em; color: #c0a062; margin-top: 0; margin-bottom: 10px;
        font-weight: 600;
    }
    .features-grid p { font-size: 1em; color: #bdbdbd; margin: 0; }

    /* --- PROCESS --- */
    .process-list-futuristic { text-align: center; background-color: #121212; }
    .process-list-futuristic h2.title-serif { font-size: 2.8em; margin-bottom: 20px; }
    .process-timeline {
        list-style: none; padding-left: 0; position: relative;
        max-width: 700px; margin: 40px auto; counter-reset: process-counter;
    }
    .process-timeline li {
        position: relative; margin-bottom: 40px; padding-left: 60px;
        text-align: left; padding-bottom: 20px; border-left: 2px solid #333;
    }
    .process-timeline li:last-child { border-left: none; padding-bottom: 0; }
    .process-timeline li h4 { color: #e0e0e0; font-size: 1.2em; margin-bottom: 5px; margin-top: 0; }
    
    .process-timeline li::before {
        content: ""; 
        position: absolute; left: -6px; top: 5px; background-color: #c0a062;
        width: 14px; height: 14px; border-radius: 50%;
    }

    /* --- TESTIMONIALS --- */
    .testimonials-futuristic { text-align: center; }
    .testimonial-item {
        max-width: 700px; margin: 0 auto 40px auto; padding: 30px;
        background-color: #222; border-left: 4px solid #c0a062;
        border-radius: 0 4px 4px 0;
    }
    .testimonial-item blockquote {
        margin: 0; font-size: 1.1em; color: #e0e0e0;
        font-style: italic; text-align: left;
    }
    .testimonial-item footer {
        margin-top: 15px; font-weight: 600; color: #f5f5f5; 
        text-align: right; font-size: 0.9em;
    }
    .testimonial-item footer span { font-weight: 300; color: #888; margin-left: 5px; }

    /* --- FINAL CTA --- */
    .final-cta-futuristic {
        background-color: #121212; color: white; text-align: center;
        margin-bottom: 0; padding-bottom: 100px; padding-top: 60px;
    }
    .final-cta-futuristic h2.title-serif { font-size: 2.2em; margin-bottom: 20px; }
    .final-cta-futuristic p { font-size: 1.1em; color: #bdbdbd; max-width: 600px; margin: 0 auto 40px auto; }

    /* --- RESPONSIVO --- */
    @media (max-width: 900px) {
        section:not(.hero-section) { padding: 60px 20px; }
        .solution-content-futuristic { flex-direction: column; }
        .solution-image-futuristic { max-width: 100%; }
        .features-grid { grid-template-columns: 1fr; }
    }
    @media (max-width: 600px) {
        .hero-content h1 { font-size: 2.5rem; }
        h2.title-serif { font-size: 2em; }
    }
</style>