interface ImportMetaEnv {
    readonly VITE_API_BASE_URL: string;
    // Add any other environment variables you access using import.meta.env
    // readonly VITE_ANOTHER_VAR: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}