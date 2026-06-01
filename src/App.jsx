import { useMemo, useState } from "react";

const frameworks = [
  {
    id: "meta-creatives-ab",
    name: "Test A/B de creatividades en Meta Ads",
    platform: "Meta Ads",
    funnel: "Awareness",
    businessUnit: "E-commerce",
    owner: "Laura Méndez",
    status: "Activo",
    kpi: "CTR",
    description:
      "Comparación controlada de piezas estáticas y videos cortos para identificar el formato con mayor respuesta inicial.",
    testExplanation:
      "Se ejecutan dos rutas creativas con la misma audiencia, presupuesto y ventana de aprendizaje. La variación ganadora se define por desempeño incremental de CTR y calidad de interacción.",
    generalObjective:
      "Mejorar la eficiencia creativa de campañas de alcance y tráfico sin alterar la segmentación base.",
    hypothesis:
      "Las piezas con demostración de producto en los primeros tres segundos generarán mayor CTR que las piezas institucionales.",
    specificObjective:
      "Identificar el mensaje y formato con mayor capacidad de capturar atención en audiencias frías.",
    duration: "14 días",
    budget: "USD 8.000",
    methodology:
      "Crear dos grupos de anuncios equivalentes, distribuir presupuesto 50/50 y mantener frecuencia, placement y optimización constantes.",
    measurement:
      "Monitoreo diario de CTR, CPM, tasa de reproducción de video y costo por visita calificada.",
    resultsReview:
      "Cierre con lectura comparativa por formato, audiencia, ubicación y recomendación para escalamiento creativo.",
    expectedKpi: "Incremento de CTR de 12%",
  },
  {
    id: "google-keywords-optimization",
    name: "Optimización de keywords en Google Ads",
    platform: "Google Ads",
    funnel: "Consideración",
    businessUnit: "Banca Personas",
    owner: "Andrés Rojas",
    status: "En revisión",
    kpi: "CPC",
    description:
      "Evaluación de concordancias, términos negativos y señales de intención para mejorar eficiencia en búsquedas no branded.",
    testExplanation:
      "Se divide la estructura de búsqueda en grupos por intención y se comparan variantes de concordancia amplia con señales y concordancia de frase.",
    generalObjective:
      "Reducir costos de tráfico calificado manteniendo volumen de sesiones y calidad de lead.",
    hypothesis:
      "Una limpieza sistemática de términos y una estructura por intención reducirán el CPC sin afectar la tasa de conversión.",
    specificObjective:
      "Determinar qué grupo de keywords aporta el mejor balance entre costo y calidad de visita.",
    duration: "21 días",
    budget: "USD 12.500",
    methodology:
      "Etiquetar keywords por intención, aplicar negativos semanales y comparar campañas espejo con igual puja objetivo.",
    measurement:
      "Seguimiento de CPC, Quality Score, tasa de conversión asistida y participación de impresiones.",
    resultsReview:
      "Revisión de términos de búsqueda, recomendaciones de negativos y matriz de keywords a escalar o pausar.",
    expectedKpi: "Reducción de CPC de 10%",
  },
  {
    id: "tiktok-lookalike-audience",
    name: "Test de audiencias lookalike en TikTok Ads",
    platform: "TikTok Ads",
    funnel: "Awareness",
    businessUnit: "Retail",
    owner: "María Fernanda Silva",
    status: "Borrador",
    kpi: "VTR",
    description:
      "Prueba de audiencias similares basadas en compradores recientes frente a intereses amplios de categoría.",
    testExplanation:
      "Se comparan audiencias lookalike 1%, 3% y segmentación por intereses, manteniendo el mismo paquete creativo y objetivo de video views.",
    generalObjective:
      "Validar si los modelos de similitud elevan la calidad de exposición en campañas de descubrimiento.",
    hypothesis:
      "Las audiencias lookalike basadas en compradores recientes tendrán mayor tasa de visualización completa.",
    specificObjective:
      "Definir el tamaño de audiencia similar que maximiza alcance calificado y eficiencia de reproducción.",
    duration: "10 días",
    budget: "USD 5.500",
    methodology:
      "Crear tres ad groups con presupuesto balanceado, exclusión de compradores actuales y rotación creativa uniforme.",
    measurement:
      "Comparar VTR, CPV, frecuencia, retención al 50% y visitas al sitio posteriores a la visualización.",
    resultsReview:
      "Lectura por tamaño de lookalike y recomendación de audiencias para campañas always-on.",
    expectedKpi: "VTR superior al 28%",
  },
  {
    id: "dv360-frequency-strategy",
    name: "Estrategia de frecuencia en DV360",
    platform: "DV360",
    funnel: "Consideración",
    businessUnit: "Seguros",
    owner: "Camilo Ortega",
    status: "Activo",
    kpi: "Reach incremental",
    description:
      "Definición de límites de frecuencia para equilibrar cobertura incremental, recordación y saturación de exposición.",
    testExplanation:
      "Se prueban tres límites de frecuencia semanales en inventory display y video para evaluar impacto en cobertura incremental y respuesta.",
    generalObjective:
      "Encontrar el punto óptimo de exposición por usuario dentro de campañas programáticas.",
    hypothesis:
      "Una frecuencia media controlada aumentará alcance incremental sin deteriorar el costo por visita asistida.",
    specificObjective:
      "Comparar frecuencia 2, 4 y 6 por semana para definir el límite operativo recomendado.",
    duration: "28 días",
    budget: "USD 18.000",
    methodology:
      "Configurar line items por límite de frecuencia, audiencias equivalentes y exclusiones compartidas para evitar solapamiento.",
    measurement:
      "Evaluación de reach incremental, viewability, frecuencia efectiva, CPA asistido y saturación por usuario.",
    resultsReview:
      "Informe con curva de frecuencia, recomendaciones de cap y aprendizajes por formato e inventario.",
    expectedKpi: "Aumento de reach incremental de 15%",
  },
  {
    id: "landing-conversion-test",
    name: "Landing page test para mejora de conversión",
    platform: "Google Ads",
    funnel: "Conversión",
    businessUnit: "Educación",
    owner: "Natalia Vargas",
    status: "Finalizado",
    kpi: "CVR",
    description:
      "Comparación de landing actual frente a una versión simplificada con formulario corto y propuesta de valor más visible.",
    testExplanation:
      "El tráfico de campañas de búsqueda y remarketing se divide entre dos experiencias de landing con medición de conversión y calidad del lead.",
    generalObjective:
      "Incrementar la tasa de conversión de leads sin disminuir la calidad de registros generados.",
    hypothesis:
      "Reducir fricción del formulario y mejorar claridad de la oferta aumentará la conversión final.",
    specificObjective:
      "Medir si una landing simplificada supera el desempeño de la versión actual en tráfico pago.",
    duration: "30 días",
    budget: "USD 9.000",
    methodology:
      "Implementar experimento 50/50, homologar eventos de analytics y controlar inversión por fuente de tráfico.",
    measurement:
      "Seguimiento de CVR, CPL, tasa de abandono del formulario, calidad del lead y tiempo en página.",
    resultsReview:
      "Análisis final con recomendación de versión ganadora, ajustes UX y plan de implementación permanente.",
    expectedKpi: "Incremento de CVR de 18%",
  },
  {
    id: "meta-retargeting-window",
    name: "Ventanas de retargeting por intención en Meta Ads",
    platform: "Meta Ads",
    funnel: "Conversión",
    businessUnit: "Marketplace",
    owner: "Sofía Bernal",
    status: "En revisión",
    kpi: "CPA",
    description:
      "Comparación de ventanas de remarketing de 7, 14 y 30 días para usuarios con diferentes señales de intención.",
    testExplanation:
      "Se estructuran audiencias de retargeting por recencia y evento, controlando exclusiones de compradores y secuencia de mensajes.",
    generalObjective:
      "Optimizar inversión de cierre de conversión mediante ventanas de audiencia más eficientes.",
    hypothesis:
      "Las ventanas cortas concentrarán mayor intención y reducirán el CPA frente a ventanas amplias.",
    specificObjective:
      "Determinar la ventana de retargeting con mejor balance entre volumen, CPA y ROAS.",
    duration: "21 días",
    budget: "USD 11.000",
    methodology:
      "Crear conjuntos por ventana, aplicar exclusiones jerárquicas y asignar presupuesto proporcional al tamaño de audiencia.",
    measurement:
      "Medición de CPA, ROAS, frecuencia, tasa de compra y contribución incremental contra holdout.",
    resultsReview:
      "Lectura de eficiencia por recencia y recomendación de arquitectura de audiencias para conversión.",
    expectedKpi: "Reducción de CPA de 9%",
  },
];

const platforms = ["Todas", "Meta Ads", "Google Ads", "TikTok Ads", "DV360"];
const funnelStages = ["Todas", "Awareness", "Consideración", "Conversión"];
const statuses = ["Todos", "Borrador", "Activo", "En revisión", "Finalizado"];

const platformStyles = {
  "Meta Ads": "platform-meta",
  "Google Ads": "platform-google",
  "TikTok Ads": "platform-tiktok",
  DV360: "platform-dv360",
};

const statusStyles = {
  Borrador: "status-draft",
  Activo: "status-active",
  "En revisión": "status-review",
  Finalizado: "status-done",
};

function uniqueValues(key) {
  return ["Todos", ...new Set(frameworks.map((item) => item[key]))];
}

function App() {
  const [filters, setFilters] = useState({
    platform: "Todas",
    funnel: "Todas",
    businessUnit: "Todos",
    owner: "Todos",
    status: "Todos",
  });
  const [selectedId, setSelectedId] = useState(frameworks[0].id);

  const businessUnits = useMemo(() => uniqueValues("businessUnit"), []);
  const owners = useMemo(() => uniqueValues("owner"), []);

  const filteredFrameworks = useMemo(() => {
    return frameworks.filter((framework) => {
      const matchesPlatform =
        filters.platform === "Todas" || framework.platform === filters.platform;
      const matchesFunnel =
        filters.funnel === "Todas" || framework.funnel === filters.funnel;
      const matchesBusiness =
        filters.businessUnit === "Todos" ||
        framework.businessUnit === filters.businessUnit;
      const matchesOwner =
        filters.owner === "Todos" || framework.owner === filters.owner;
      const matchesStatus =
        filters.status === "Todos" || framework.status === filters.status;

      return (
        matchesPlatform &&
        matchesFunnel &&
        matchesBusiness &&
        matchesOwner &&
        matchesStatus
      );
    });
  }, [filters]);

  const selectedFramework =
    filteredFrameworks.find((framework) => framework.id === selectedId) ||
    filteredFrameworks[0] ||
    frameworks.find((framework) => framework.id === selectedId) ||
    frameworks[0];

  const metrics = useMemo(() => {
    const activeOrReview = frameworks.filter((framework) =>
      ["Activo", "En revisión"].includes(framework.status),
    ).length;

    return [
      {
        label: "Total de frameworks",
        value: frameworks.length,
        detail: "Casos documentados",
      },
      {
        label: "Plataformas cubiertas",
        value: new Set(frameworks.map((framework) => framework.platform)).size,
        detail: "Meta, Google, TikTok y DV360",
      },
      {
        label: "Unidades de negocio",
        value: new Set(frameworks.map((framework) => framework.businessUnit))
          .size,
        detail: "Con owners asignados",
      },
      {
        label: "Activos o en revisión",
        value: activeOrReview,
        detail: "Listos para seguimiento",
      },
    ];
  }, []);

  function updateFilter(key, value) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  function clearFilters() {
    setFilters({
      platform: "Todas",
      funnel: "Todas",
      businessUnit: "Todos",
      owner: "Todos",
      status: "Todos",
    });
  }

  return (
    <main className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">Testing media hub</p>
          <h1>Repositorio Centralizado de Frameworks</h1>
          <p className="hero-copy">
            Documento único para consolidar frameworks de testing aplicables a
            campañas digitales, facilitar la consulta por plataforma y dar
            seguimiento a estados, responsables y aprendizajes.
          </p>
        </div>
        <div className="hero-panel" aria-label="Estado general del repositorio">
          <span className="panel-label">Última actualización</span>
          <strong>Q2 2026</strong>
          <span>Vista demo para negocio</span>
        </div>
      </header>

      <section className="metrics-grid" aria-label="Resumen del repositorio">
        {metrics.map((metric) => (
          <article className="metric-card" key={metric.label}>
            <span className="metric-label">{metric.label}</span>
            <strong>{metric.value}</strong>
            <span>{metric.detail}</span>
          </article>
        ))}
      </section>

      <section className="workspace">
        <aside className="filters-panel" aria-label="Filtros de consulta">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Consulta</p>
              <h2>Filtros</h2>
            </div>
            <button className="text-button" type="button" onClick={clearFilters}>
              Limpiar
            </button>
          </div>

          <FilterGroup label="Plataforma">
            <SegmentedControl
              options={platforms}
              value={filters.platform}
              onChange={(value) => updateFilter("platform", value)}
            />
          </FilterGroup>

          <FilterGroup label="Etapa del funnel">
            <SegmentedControl
              options={funnelStages}
              value={filters.funnel}
              onChange={(value) => updateFilter("funnel", value)}
            />
          </FilterGroup>

          <FilterSelect
            label="Unidad de negocio"
            value={filters.businessUnit}
            options={businessUnits}
            onChange={(value) => updateFilter("businessUnit", value)}
          />
          <FilterSelect
            label="Responsable"
            value={filters.owner}
            options={owners}
            onChange={(value) => updateFilter("owner", value)}
          />
          <FilterSelect
            label="Estado"
            value={filters.status}
            options={statuses}
            onChange={(value) => updateFilter("status", value)}
          />
        </aside>

        <section className="content-grid">
          <div className="list-panel">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Frameworks</p>
                <h2>Listado de consulta</h2>
              </div>
              <span className="result-count">
                {filteredFrameworks.length} resultado
                {filteredFrameworks.length === 1 ? "" : "s"}
              </span>
            </div>

            <div className="framework-list">
              {filteredFrameworks.length > 0 ? (
                filteredFrameworks.map((framework) => (
                  <FrameworkCard
                    framework={framework}
                    isSelected={framework.id === selectedFramework.id}
                    key={framework.id}
                    onSelect={() => setSelectedId(framework.id)}
                  />
                ))
              ) : (
                <div className="empty-state">
                  <strong>No hay frameworks con esos filtros.</strong>
                  <span>
                    Ajusta la consulta para ver nuevamente los casos disponibles.
                  </span>
                </div>
              )}
            </div>
          </div>

          <FrameworkDetail framework={selectedFramework} />
        </section>
      </section>
    </main>
  );
}

function FilterGroup({ children, label }) {
  return (
    <div className="filter-group">
      <span>{label}</span>
      {children}
    </div>
  );
}

function FilterSelect({ label, onChange, options, value }) {
  return (
    <label className="filter-select">
      <span>{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option value={option} key={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function SegmentedControl({ onChange, options, value }) {
  return (
    <div className="segmented-control">
      {options.map((option) => (
        <button
          className={option === value ? "is-active" : ""}
          type="button"
          onClick={() => onChange(option)}
          key={option}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

function FrameworkCard({ framework, isSelected, onSelect }) {
  return (
    <button
      className={`framework-card ${isSelected ? "is-selected" : ""}`}
      type="button"
      onClick={onSelect}
    >
      <div className="card-topline">
        <PlatformBadge platform={framework.platform} />
        <StatusBadge status={framework.status} />
      </div>
      <h3>{framework.name}</h3>
      <p>{framework.description}</p>
      <dl className="card-meta">
        <div>
          <dt>Funnel</dt>
          <dd>{framework.funnel}</dd>
        </div>
        <div>
          <dt>Unidad</dt>
          <dd>{framework.businessUnit}</dd>
        </div>
        <div>
          <dt>Responsable</dt>
          <dd>{framework.owner}</dd>
        </div>
        <div>
          <dt>KPI</dt>
          <dd>{framework.kpi}</dd>
        </div>
      </dl>
    </button>
  );
}

function FrameworkDetail({ framework }) {
  const detailSections = [
    ["Explicación del test", framework.testExplanation],
    ["Objetivo general", framework.generalObjective],
    ["Hipótesis", framework.hypothesis],
    ["Objetivo específico", framework.specificObjective],
    ["Duración", framework.duration],
    ["Presupuesto", framework.budget],
    ["Metodología de implementación", framework.methodology],
    ["Medición del desempeño", framework.measurement],
    ["Revisión de resultados", framework.resultsReview],
    ["Responsable", framework.owner],
    ["Unidad de negocio", framework.businessUnit],
    ["Plataforma", framework.platform],
    ["KPI esperado", framework.expectedKpi],
  ];

  return (
    <article className="detail-panel" aria-label="Vista detalle del framework">
      <div className="detail-header">
        <div>
          <p className="eyebrow">Vista detalle</p>
          <h2>{framework.name}</h2>
        </div>
        <div className="detail-badges">
          <PlatformBadge platform={framework.platform} />
          <StatusBadge status={framework.status} />
        </div>
      </div>

      <div className="detail-summary">
        <div>
          <span>KPI principal</span>
          <strong>{framework.kpi}</strong>
        </div>
        <div>
          <span>Funnel</span>
          <strong>{framework.funnel}</strong>
        </div>
        <div>
          <span>Duración</span>
          <strong>{framework.duration}</strong>
        </div>
      </div>

      <div className="detail-sections">
        {detailSections.map(([title, content]) => (
          <section className="detail-section" key={title}>
            <h3>{title}</h3>
            <p>{content}</p>
          </section>
        ))}
      </div>
    </article>
  );
}

function PlatformBadge({ platform }) {
  return (
    <span className={`badge platform-badge ${platformStyles[platform]}`}>
      <span aria-hidden="true" />
      {platform}
    </span>
  );
}

function StatusBadge({ status }) {
  return <span className={`badge status-badge ${statusStyles[status]}`}>{status}</span>;
}

export default App;
