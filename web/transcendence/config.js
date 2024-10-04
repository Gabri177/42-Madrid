const config = {
    SECRET_KEY: 'REPLACE_LOCALLY',
    DJANGO_DEBUG: true, // Change to boolean
    CLIENT_ID: 'REPLACE_LOCALLY',
    CLIENT_SECRET: 'REPLACE_LOCALLY',
    HOST: 'localhost',
    PORT: 8080,
    REDIRECT_URI: function() {
        return `http://${this.HOST}:${this.PORT}/api/auth/login`;
    },
    URL_API: function() {
        return `http://${this.HOST}:${this.PORT}/api`;
    },
    POSTGRES_DB: 'mydatabase',
    POSTGRES_USER: 'myuser',
    POSTGRES_PASSWORD: REPLACE_LOCALLY
    PGADMIN_DEFAULT_EMAIL: 'admin@example.com',
    PGADMIN_DEFAULT_PASSWORD: REPLACE_LOCALLY
};

// Export the config object
export default config;
