// ============================================================
// i18n — Translation dictionary
// Default language: English (en)
// ============================================================

export type Lang = "en" | "es";

export const translations = {
  en: {
    // ---- Navbar ----
    nav: {
      dashboard: "Dashboard",
      generateNew: "Generate New",
      langToggle: "ES",
      langLabel: "Español",
    },
    // ---- Footer ----
    footer: {
      rights: "All rights reserved.",
    },
    // ---- Dashboard page ----
    dashboard: {
      title: "Dashboard",
      subtitle: "Manage and monitor your generated listicles.",
      generateBtn: "Generate New Listicle",
      stats: {
        completed: "Completed",
        inProgress: "In Progress",
        failed: "Failed",
      },
      retry: "Retry",
      // Status badges
      status: {
        Completed: "Completed",
        "In-Progress": "In Progress",
        Failed: "Failed",
        Pending: "Pending",
      },
      // Empty state
      empty: {
        title: "No listicles yet",
        description:
          "Start by generating your first pre-landing listicle. You only need the product name, its URL, and a research JSON file.",
        cta: "Generate First Listicle",
      },
      // Card actions
      card: {
        preview: "Preview",
        delete: "Delete listicle",
      },
      // Details modal
      modal: {
        subtitle: "Listicle Details",
        visitProduct: "Visit product website",
        close: "Close",
        status: "Generation Status",
        createdAt: "Created At",
        recordId: "Record ID",
        copyId: "Copy ID",
        copied: "Copied!",
        openListicle: "Open Generated Listicle",
        downloadListicle: "Download HTML File",
        copyLink: "Copy Public Link",
        previewTitle: "Interactive Preview",
        tabPreview: "Preview",
        tabSource: "HTML Code",
        loadingSource: "Loading source code…",
        hide: "Hide",
        show: "Show",
        deleteListicle: "Delete Listicle",
        deleting: "Deleting…",
        // In-Progress
        inProgressTitle: "Generation is underway",
        inProgressDesc:
          "The n8n pipeline is analyzing the research and writing the pre-landing. This process usually takes 1–2 minutes. This page will update automatically when ready.",
        // Failed
        failedTitle: "Error in listicle generation",
        failedDesc: "An error occurred in the external pipeline.",
        failedSuggestions: "Troubleshooting suggestions:",
        failedTip1:
          "Check the execution logs in your n8n console to identify which node failed.",
        failedTip2:
          "Make sure the research JSON file has the proper format.",
        failedTip3: "Verify that the",
        failedTip3b:
          "bucket is created in your Supabase storage and is public.",
        // Pending
        pendingTitle: "Waiting for processing to start",
        pendingDesc:
          "The listicle has been registered in the database but has not yet started processing in n8n.",
      },
      // Delete confirmation
      deleteModal: {
        title: "Permanently delete listicle?",
        description:
          'This action cannot be undone. The data for the product "<name>" will be deleted from the database and its HTML file from the cloud.',
        label: "Type the product name to confirm:",
        placeholder: "Type the product name here…",
        cancel: "Cancel",
        confirm: "Delete",
        deleting: "Deleting…",
      },
    },
    // ---- Create page ----
    create: {
      breadcrumb: "Generate New",
      title: "Generate New Listicle",
      subtitle:
        "Fill in the form with the product data and upload the research JSON file to start the automatic generation process.",
      form: {
        productName: "Product Name",
        productNamePlaceholder: "E.g.: Ultra Boost Pro Max",
        productUrl: "Product URL",
        productUrlPlaceholder: "https://example.com/product",
        researchFile: "Research JSON File",
        dragOrClick: "Drag your file here or",
        clickToSelect: "click to select",
        onlyJson: "Only .json files",
        clickToChange: "Click to change the file",
        submit: "Start Generation",
        submitting: "Generating…",
        cancel: "Cancel",
        errorRequired: "All fields are required.",
        errorJson: "The file must be of type .json",
        errorGeneric: "Unexpected error. Please try again.",
        errorApi: "Error starting the generation.",
        // Loading steps
        step0: "Uploading research file…",
        step1: "Verifying data structure…",
        step2: "Sending request to n8n…",
        loadingNote:
          "Please don't close this tab. We are initializing the AI pipeline to generate your landing page.",
      },
      info: {
        title: "How does the process work?",
        description1: "When you submit the form, the listicle is registered with status",
        inProgress: '"In Progress"',
        description2:
          ". The data is sent to n8n, which orchestrates the static HTML generation. Once completed, n8n sends the result to the callback and the status updates to",
        completed: '"Completed"',
        description3: ".",
      },
    },
  },

  es: {
    // ---- Navbar ----
    nav: {
      dashboard: "Dashboard",
      generateNew: "Generar Nuevo",
      langToggle: "EN",
      langLabel: "English",
    },
    // ---- Footer ----
    footer: {
      rights: "Todos los derechos reservados.",
    },
    // ---- Dashboard page ----
    dashboard: {
      title: "Dashboard",
      subtitle: "Gestiona y monitorea tus listicles generados.",
      generateBtn: "Generar Nuevo Listicle",
      stats: {
        completed: "Completados",
        inProgress: "En Progreso",
        failed: "Fallidos",
      },
      retry: "Reintentar",
      status: {
        Completed: "Completado",
        "In-Progress": "En Progreso",
        Failed: "Fallido",
        Pending: "Pendiente",
      },
      empty: {
        title: "No hay listicles todavía",
        description:
          "Comienza generando tu primer listicle pre-landing. Solo necesitas el nombre del producto, su URL y un archivo JSON de investigación.",
        cta: "Generar Primer Listicle",
      },
      card: {
        preview: "Previsualizar",
        delete: "Eliminar listicle",
      },
      modal: {
        subtitle: "Detalles del Listicle",
        visitProduct: "Visitar web del producto",
        close: "Cerrar",
        status: "Estado de Generación",
        createdAt: "Fecha de Creación",
        recordId: "ID del Registro",
        copyId: "Copiar ID",
        copied: "Copiado",
        openListicle: "Abrir Listicle Generado",
        downloadListicle: "Descargar Archivo HTML",
        copyLink: "Copiar Enlace Público",
        previewTitle: "Previsualización Interactiva",
        tabPreview: "Vista Previa",
        tabSource: "Código HTML",
        loadingSource: "Cargando código fuente…",
        hide: "Ocultar",
        show: "Mostrar",
        deleteListicle: "Eliminar Listicle",
        deleting: "Eliminando…",
        inProgressTitle: "La generación está en marcha",
        inProgressDesc:
          "El pipeline en n8n está analizando la investigación y escribiendo la pre-landing. Este proceso suele tomar entre 1 y 2 minutos. Esta página se actualizará automáticamente cuando esté listo.",
        failedTitle: "Error en la generación del listicle",
        failedDesc: "Ocurrió un error en el pipeline externo.",
        failedSuggestions: "Sugerencias de resolución:",
        failedTip1:
          "Verifica los registros de ejecución en tu consola de n8n para identificar qué nodo falló.",
        failedTip2:
          "Asegúrate de que el archivo JSON de investigación tenga el formato adecuado.",
        failedTip3: "Revisa que el bucket",
        failedTip3b:
          "esté creado en tu almacenamiento de Supabase y sea público.",
        pendingTitle: "Esperando inicio de procesamiento",
        pendingDesc:
          "El listicle ha sido registrado en la base de datos pero aún no ha comenzado a procesarse en n8n.",
      },
      deleteModal: {
        title: "¿Eliminar listicle de manera permanente?",
        description:
          'Esta acción no se puede deshacer. Se borrarán los datos del producto "<name>" de la base de datos y su archivo HTML de la nube.',
        label: "Escribe el nombre del producto para confirmar:",
        placeholder: "Escribe el nombre del producto aquí…",
        cancel: "Cancelar",
        confirm: "Eliminar",
        deleting: "Eliminando…",
      },
    },
    // ---- Create page ----
    create: {
      breadcrumb: "Generar Nuevo",
      title: "Generar Nuevo Listicle",
      subtitle:
        "Completa el formulario con los datos del producto y sube el archivo JSON de investigación para iniciar el proceso de generación automática.",
      form: {
        productName: "Nombre del Producto",
        productNamePlaceholder: "Ej: Ultra Boost Pro Max",
        productUrl: "URL del Producto",
        productUrlPlaceholder: "https://ejemplo.com/producto",
        researchFile: "Archivo JSON de Investigación",
        dragOrClick: "Arrastra tu archivo aquí o",
        clickToSelect: "haz clic para seleccionar",
        onlyJson: "Solo archivos .json",
        clickToChange: "Haz clic para cambiar el archivo",
        submit: "Iniciar Generación",
        submitting: "Generando…",
        cancel: "Cancelar",
        errorRequired: "Todos los campos son obligatorios.",
        errorJson: "El archivo debe ser de tipo .json",
        errorGeneric: "Error inesperado. Intente de nuevo.",
        errorApi: "Error al iniciar la generación.",
        step0: "Subiendo archivo de investigación…",
        step1: "Verificando estructura de datos…",
        step2: "Enviando solicitud a n8n…",
        loadingNote:
          "Por favor, no cierres esta pestaña. Estamos inicializando el pipeline de IA para generar tu landing page.",
      },
      info: {
        title: "¿Cómo funciona el proceso?",
        description1: "Al enviar el formulario, se registra el listicle con estado",
        inProgress: '"En Progreso"',
        description2:
          ". Los datos se envían a n8n, que orquesta la generación del HTML estático. Una vez completado, n8n envía el resultado al callback y el estado se actualiza a",
        completed: '"Completado"',
        description3: ".",
      },
    },
  },
} as const;

type StringifyLeaves<T> = {
  [K in keyof T]: T[K] extends string
    ? string
    : T[K] extends object
    ? StringifyLeaves<T[K]>
    : T[K];
};

export type Translations = StringifyLeaves<typeof translations.en>;

