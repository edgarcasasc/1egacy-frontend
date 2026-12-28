<script lang="ts">
    import { MetaTags } from 'svelte-meta-tags';
    import { fade } from 'svelte/transition';
    import { onMount } from 'svelte';
    import { trackEvent } from '$lib/utils/analytics';

    let isSubmitting = false;
    let submitStatus: 'success' | 'error' | null = null;
    let errorMessage = '';
    let feedbackElement: HTMLParagraphElement | null = null;
    let consultaFormElement: HTMLFormElement;

    let interesPreseleccionado = '';
    let leadFormStarted = false;

    function trackLeadFormStart() {
        if (!leadFormStarted) {
            leadFormStarted = true;
            trackEvent('lead_form_start', { source_section: 'ficha_linaje_form' });
        }
    }

    onMount(() => {
        // Pre-cargar pieza de interés si viene en los query params
        const urlParams = new URLSearchParams(window.location.search);
        const interesParam = urlParams.get('interes');
        if (interesParam) {
            interesPreseleccionado = interesParam;
        }
    });

    // --- LÓGICA DE VALIDACIÓN ---
    function showValidationMessages() {
        if (!consultaFormElement) return;
        consultaFormElement.classList.add('submitted');

        const inputs = consultaFormElement.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(
            'input[required], textarea[required], select[required], input[type="email"]'
        );
        inputs.forEach(input => {
            const errorContainer = input.parentElement?.querySelector('.error-message');
            if (errorContainer) {
                errorContainer.textContent = '';
                if (!input.checkValidity()) {
                    if (input.validity.valueMissing) {
                        errorContainer.textContent = 'Este campo es necesario para continuar.';
                    } else if (input.validity.typeMismatch && input.type === 'email') {
                        errorContainer.textContent = 'Por favor, introduce un correo válido.';
                    } else {
                        errorContainer.textContent = input.validationMessage;
                    }
                }
            }
        });
    }

    function clearValidationMessages() {
        if (!consultaFormElement) return;
        consultaFormElement.classList.remove('submitted');
        const errorMessages = consultaFormElement.querySelectorAll('.error-message');
        errorMessages.forEach(span => {
            span.textContent = '';
        });
    }

    async function handleConsultaSubmit() {
        if (!consultaFormElement.checkValidity()) {
            showValidationMessages();
            const firstInvalid = consultaFormElement.querySelector<HTMLElement>(':invalid');
            firstInvalid?.focus();
            return;
        }

        clearValidationMessages();
        isSubmitting = true;
        submitStatus = null;
        errorMessage = '';

        const formData = new FormData(consultaFormElement);
        const data = Object.fromEntries(formData.entries());
        
        // Mapeo seguro para compatibilidad absoluta con el backend (antiguo y nuevo esquema)
        const payload = {
            nombre: data.nombre,
            email: data.email,
            correo: data.email,
            apellido: data.apellido_principal,
            apellido_principal: data.apellido_principal,
            origen_familiar: data.origen_familiar || '',
            interes: data.interes,
            contexto_familiar: data.contexto_familiar || '',
            vision: data.contexto_familiar || 'No especificado',
            tema_central: `${data.apellido_principal}${data.origen_familiar ? ` (${data.origen_familiar})` : ''}`,
            motivo: interesPreseleccionado ? `Interés en: ${interesPreseleccionado}` : '',
            pieza_interes: interesPreseleccionado || '',
            tipo: `Ficha Inicial de Linaje` + (interesPreseleccionado ? ` (${interesPreseleccionado})` : '')
        };

        try {
            const response = await fetch('https://api.somos1egacy.com/capture-consulta', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                let errorDetail = response.statusText;
                try { const errorJson = await response.json(); errorDetail = errorJson.detail || errorDetail; } catch (_) {}
                throw new Error(`Error del servidor (${response.status}): ${errorDetail}`);
            }

            const result = await response.json();
            if (result.status === 'success') {
                submitStatus = 'success';
                // Enviar evento de éxito a GTM (conversión clave)
                trackEvent('lead_form_submit', { 
                    source_section: 'ficha_linaje_form', 
                    status: 'success',
                    apellido: String(data.apellido_principal || '') 
                });
                consultaFormElement.reset();
                interesPreseleccionado = '';
            } else {
                throw new Error(result.message || 'La respuesta del servidor no indicó éxito.');
            }

            setTimeout(() => { feedbackElement?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 50);

        } catch (error) {
            console.error('Error al enviar formulario:', error);
            submitStatus = 'error';
            errorMessage = error instanceof Error ? error.message : 'Ocurrió un error desconocido.';
            setTimeout(() => { feedbackElement?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 50);
        } finally {
            isSubmitting = false;
        }
    }

    // --- Meta Tags ---
    const pageTitle = "Historia familiar y proyectos de legado | 1egacy";
    const pageDescription = "Explora el mundo de la historia familiar, la heráldica y el legado. Conoce nuestra filosofía y registra tu interés en futuros proyectos personalizados de 1egacy.";
    const canonicalUrl = "https://somos1egacy.com/solicitar-consulta";
</script>

<MetaTags
    title={pageTitle}
    description={pageDescription}
    canonical={canonicalUrl}
/>

<div class="consultation-page">

    <header class="consultation-header">
        <h1>Toda historia comienza con una pregunta.</h1>
        <p>¿De dónde venimos? ¿Quiénes llevaron nuestro apellido antes que nosotros? ¿Qué historias merecen sobrevivir al paso del tiempo?</p>
        <p>En <strong>1egacy</strong> reunimos investigación histórica, narrativa y arte para dar vida a la memoria familiar y preservar aquello que merece ser recordado.</p>
        <p class="hero-micro">Investigación · Identidad · Legado</p>
    </header>

    <section class="consultation-process">
        <h3>Nuestra forma de trabajar</h3>
        <div class="process-steps">
            <div class="step">
                <h4>1) Descubrir</h4>
                <p>Un apellido, una fotografía o un recuerdo pueden ser el comienzo de una historia extraordinaria.</p>
            </div>
            <div class="step">
                <h4>2) Reconstruir</h4>
                <p>Exploramos fuentes históricas, personajes, territorios y símbolos para comprender el pasado desde su contexto.</p>
            </div>
            <div class="step">
                <h4>3) Preservar</h4>
                <p>Damos forma a esas historias mediante experiencias digitales, expresiones artísticas y producciones audiovisuales.</p>
            </div>
        </div>
    </section>

    <section class="consultation-form">
        <h2 class="title-serif">Cuéntanos tu proyecto</h2>
        <p>Cada historia es diferente. Queremos conocer qué te gustaría descubrir, preservar o transmitir a las próximas generaciones.</p>
        <p><strong>Nuestros proyectos personalizados son servicios profesionales de pago.</strong> Actualmente, las investigaciones individuales se encuentran en pausa. Puedes registrar tu interés en futuras aperturas.</p>

        <form bind:this={consultaFormElement} on:submit|preventDefault={handleConsultaSubmit} novalidate>
            <div class="form-group">
                <label for="nombre">Nombre(s)</label>
                <input type="text" id="nombre" name="nombre" placeholder="Tu nombre" required aria-required="true" on:focus={trackLeadFormStart}>
                <span class="error-message" aria-live="polite"></span> 
            </div>
            
            <div class="form-group">
                <label for="email">Correo electrónico</label>
                <input type="email" id="email" name="email" placeholder="nombre@ejemplo.com" required aria-required="true" on:focus={trackLeadFormStart}>
                <span class="error-message" aria-live="polite"></span> 
            </div>

            <div class="form-group">
                <label for="apellido-principal">Apellido principal o tema de interés</label>
                <input type="text" id="apellido-principal" name="apellido_principal" placeholder="Ej. Garza en Nuevo León" required aria-required="true" on:focus={trackLeadFormStart}>
                <span class="error-message" aria-live="polite"></span> 
            </div>

            <div class="form-group">
                <label for="origen-familiar">País / ciudad de origen familiar (Opcional)</label>
                <input type="text" id="origen-familiar" name="origen_familiar" placeholder="Ej. Monterrey, México / Asturias, España" on:focus={trackLeadFormStart}>
                <span class="error-message" aria-live="polite"></span> 
            </div>

            {#if interesPreseleccionado}
                <div class="form-group">
                    <label for="pieza-interes">Pieza de interés</label>
                    <input type="text" id="pieza-interes" name="pieza_interes" value={interesPreseleccionado} readonly on:focus={trackLeadFormStart}>
                    <span class="error-message" aria-live="polite"></span>
                </div>
            {/if}
            
            <div class="form-group">
                <label for="interes">¿Qué te interesa?</label>
                <select id="interes" name="interes" required on:change={trackLeadFormStart} on:focus={trackLeadFormStart}>
                    <option value="" disabled selected>Selecciona una opción</option>
                    <option value="Códice digital">Códice del Legado</option>
                    <option value="Regalo familiar">Regalo familiar</option>
                    <option value="Investigación">Investigación histórica y genealógica</option>
                    <option value="Pieza física">Pieza física</option>
                    <option value="Film">Producción audiovisual familiar</option>
                    <option value="No estoy seguro">Aún estoy explorando las posibilidades</option>
                </select>
                <span class="error-message" aria-live="polite"></span>
            </div>
            
            <div class="form-group">
                <label for="contexto-familiar">¿Qué historia te gustaría preservar?</label>
                <textarea id="contexto-familiar" name="contexto_familiar" placeholder="Cuéntanos sobre las personas, lugares, recuerdos o acontecimientos que consideras importantes." on:focus={trackLeadFormStart}></textarea>
                <span class="error-message" aria-live="polite"></span> 
            </div>

            <div class="submit-button-container">
                <button type="submit" class="cta-button" class:loading={isSubmitting} disabled={isSubmitting}>
                    <span>
                        {#if isSubmitting}
                            <div class="spinner"></div>&nbsp;&nbsp;REGISTRANDO...
                        {:else}
                            REGISTRAR MI INTERÉS
                        {/if}
                    </span>
                </button>
            </div>
        </form>

        {#if submitStatus === 'success'}
            <p bind:this={feedbackElement} class="feedback success" transition:fade><strong>Gracias por compartir tu historia.</strong><br>Tu interés ha quedado registrado. Mientras tanto, te invitamos a descubrir las historias que ya forman parte de nuestro archivo.<br><em>Porque algún día, nosotros también seremos los antepasados de alguien.</em></p>
        {:else if submitStatus === 'error'}
            <p bind:this={feedbackElement} class="feedback error" transition:fade>No hemos podido registrar tu interés en este momento. Por favor, inténtalo nuevamente más tarde.</p>
        {/if}

        <p class="trust-microcopy">Tu registro no inicia una investigación ni constituye una contratación. La disponibilidad de los servicios podrá variar según la naturaleza de cada proyecto.</p>
    </section>

</div>

<style>
    /* --- ESTILOS PARA EL SPINNER --- */
    .spinner { display: inline-block; width: 20px; height: 20px;
        border: 3px solid rgba(255, 255, 255, 0.3); border-radius: 50%;
        border-top-color: #ffffff; animation: spin 1s ease-in-out infinite;
        vertical-align: middle; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .cta-button.loading span { display: flex; justify-content: center; align-items: center; }

    /* --- ESTILOS GLOBALES --- */
    :global(body) { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif;
        margin: 0; background-color: #121212; color: #e0e0e0; line-height: 1.7; }
    
    h1, h2.title-serif, h3.title-serif { font-family: "Palatino Linotype", "Book Antiqua", Palatino, serif;
        font-weight: 400; color: #f5f5f5; text-shadow: 0 1px 3px rgba(0,0,0,0.5); }
    
    .consultation-page { padding: 80px 40px; max-width: 900px; margin: 60px auto;
        border-radius: 12px; background-color: #1a1a1a; box-shadow: 0 0 30px rgba(0, 0, 0, 0.4); }

    /* --- SECCIÓN 1: HEADER --- */
    .consultation-header { text-align: center; margin-bottom: 60px;
        border-bottom: 1px solid rgba(192, 160, 98, 0.2); padding-bottom: 40px; }
    .consultation-header h1 { font-size: 2.8em; margin-bottom: 20px; }
    .consultation-header p { font-size: 1.1em; color: #bdbdbd; max-width: 700px; margin: 0 auto 10px; }
    .hero-micro { font-size: 0.9em; font-style: italic; color: #888; margin-top: 15px; }

    /* --- SECCIÓN 2: PROCESO --- */
    .consultation-process { margin-bottom: 60px; text-align: center; }
    .consultation-process h3 { font-family: -apple-system, sans-serif;
        font-size: 1.6em; color: #e0e0e0; margin-bottom: 40px; font-weight: 600; }
    .process-steps { display: flex; justify-content: space-around; gap: 30px;
        text-align: left; flex-wrap: wrap; }
    .step { flex-basis: calc(33.333% - 20px); min-width: 250px; background-color: #222;
        padding: 25px; border-radius: 8px; border-left: 3px solid #c0a062; }
    .step h4 { font-size: 1.1em; font-weight: 600; color: #c0a062;
        margin: 0 0 10px 0; display: flex; align-items: center; }
    .step h4::before { content: '✓'; display: inline-block; margin-right: 10px;
        font-size: 1.2em; color: #c0a062; }
    .step p { font-size: 0.95em; color: #bdbdbd; line-height: 1.6; margin: 0; }

    /* --- SECCIÓN 3: FORMULARIO --- */
    .consultation-form h2.title-serif { font-size: 2.2em; text-align: center; margin-bottom: 40px; }
    .form-group { margin-bottom: 25px; }
    .form-group label { display: block; margin-bottom: 8px; font-size: 0.95em;
        color: #bdbdbd; font-weight: 500; }
    
    .form-group input[type="text"],
    .form-group input[type="email"],
    .form-group input[type="tel"],
    .form-group textarea,
    .form-group select {
        width: 100%; padding: 14px 18px; background-color: #2a2a2a;
        border: 1px solid #444; border-radius: 6px; color: #e0e0e0;
        font-size: 1em; box-sizing: border-box; font-family: inherit;
        transition: border-color 0.3s ease, box-shadow 0.3s ease;
    }
    
    .form-group select { appearance: none; cursor: pointer; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23bdbdbd' d='M6 9L1 4h10z'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 15px center; }

    .form-group input:focus,
    .form-group textarea:focus,
    .form-group select:focus {
        outline: none; border-color: #c0a062;
        box-shadow: 0 0 0 3px rgba(192, 160, 98, 0.3);
        background-color: #333;
    }
    .form-group textarea { min-height: 120px; resize: vertical; }

    /* ESTADO INVÁLIDO */
    form.submitted input:invalid,
    form.submitted textarea:invalid,
    form.submitted select:invalid {
         border-color: #e53e3e;
         box-shadow: 0 0 0 3px rgba(229, 62, 62, 0.2);
    }

    ::placeholder { color: #777; opacity: 1; font-style: italic; }

    .error-message { color: #fc8181; font-size: 0.875rem; display: block;
        min-height: 1.2em; margin-top: 6px; font-style: italic; }

    .submit-button-container { text-align: center; margin-top: 40px; }
    
    .cta-button { display: inline-block; padding: 15px 30px; background-color: #c0a062;
        color: #121212; text-decoration: none; font-weight: bold; font-size: 1.1rem;
        border-radius: 5px; transition: background-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
        cursor: pointer; border: none; text-transform: uppercase; letter-spacing: 1px; }
    
    .cta-button:hover { background-color: #a08450; transform: translateY(-2px);
        box-shadow: 0 4px 10px rgba(192, 160, 98, 0.3); }
    
    button:disabled { opacity: 0.6; cursor: not-allowed; }

    .feedback { text-align: center; margin-top: 20px; padding: 15px;
        border-radius: 6px; font-weight: 500; }
    .feedback.success { background-color: rgba(50, 150, 50, 0.2); color: #68d391; border: 1px solid #68d391; }
    .feedback.error { background-color: rgba(200, 50, 50, 0.2); color: #fc8181; border: 1px solid #fc8181; }

    .trust-microcopy { text-align: center; margin-top: 20px; font-size: 0.9em; color: #888; }

    /* --- RESPONSIVIDAD --- */
    @media (max-width: 768px) {
        .consultation-page { padding: 60px 20px; margin: 40px 15px; }
        .consultation-header h1 { font-size: 2.2em; }
        .consultation-header p { font-size: 1.1em; }
        .process-steps { flex-direction: column; gap: 20px; }
        .step { flex-basis: 100%; }
        .consultation-form h2.title-serif { font-size: 1.8em; }
    }
    @media (max-width: 480px) {
        .consultation-page { padding: 40px 15px; }
        .consultation-header h1 { font-size: 1.9em; }
        .consultation-header p { font-size: 1em; }
        .consultation-process h3 { font-size: 1.4em; }
        .step p { font-size: 0.9em; }
        .consultation-form h2.title-serif { font-size: 1.6em; }
        .form-group input, .form-group textarea, .form-group select { padding: 12px 15px; font-size: 0.95em;}
    }
</style>